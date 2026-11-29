# SnapBrand System Architecture

This document details the cloud architecture, network topology, and 12-stage automated DevSecOps delivery workflow for **SnapBrand**.

---

## 1. AWS Multi-AZ Runtime Architecture

The infrastructure is provisioned through AWS CloudFormation (`infra/cloudformation.yml`) and spans two Availability Zones (`ap-southeast-2a` and `ap-southeast-2b`) in Sydney.

```mermaid
flowchart LR
    classDef client fill:#0ea5e9,stroke:#0284c7,stroke-width:1.5px,color:#ffffff,font-weight:bold;
    classDef network fill:#1e293b,stroke:#38bdf8,stroke-width:1.5px,color:#f8fafc;
    classDef compute fill:#0f172a,stroke:#818cf8,stroke-width:1.5px,color:#f8fafc;
    classDef aws fill:#0b0f19,stroke:#64748b,stroke-width:1px,color:#94a3b8;

    User([Internet Client]):::client -->|HTTP :80| ALB[Application Load Balancer<br/>Dual-AZ Public Subnets]:::network

    subgraph VPC ["AWS VPC 10.0.0.0/16 (Sydney ap-southeast-2)"]
        direction LR
        ALB -->|"/ (default)"| TG_FE[Frontend Target Group]:::network
        ALB -->|"/api/* & /health"| TG_BE[Backend Target Group]:::network

        subgraph ASG ["Private Subnets — Auto Scaling Group (Min 2, Max 4)"]
            direction TB
            subgraph AZ_A ["AZ: ap-southeast-2a"]
                EC2_A["EC2 Instance (t3.micro)<br/>• Frontend (React :80)<br/>• Backend (Node :5000)"]:::compute
            end
            subgraph AZ_B ["AZ: ap-southeast-2b"]
                EC2_B["EC2 Instance (t3.micro)<br/>• Frontend (React :80)<br/>• Backend (Node :5000)"]:::compute
            end
        end

        TG_FE --> EC2_A & EC2_B
        TG_BE --> EC2_A & EC2_B
        ASG -.->|Egress Updates| NAT[NAT Gateway]:::network
    end

    ECR[("Amazon ECR<br/>Immutable Tags")]:::aws -.->|Pull Images| ASG
    ASG -.->|Metrics & Logs| CW["CloudWatch + Alarms"]:::aws --> SNS[SNS Email Alert]:::aws
```

### Key Security & Availability Highlights
* **Network Isolation:** Public subnets host only the ALB and NAT Gateway. EC2 instances reside inside private subnets without public IPs.
* **Closed Port 22:** Port 22 (SSH) is completely closed to the internet. Server management is handled exclusively via AWS Systems Manager (SSM) Session Manager.
* **Target Group Path Routing:** The ALB routes static web traffic (`/`) to the frontend target group and API requests (`/api/*`, `/health`, `/metrics`) to the backend target group.
* **Tag Immutability:** ECR repositories are configured with `ImageTagMutability: IMMUTABLE` and scan-on-push to prevent tag poisoning and detect container CVEs.

---

## 2. 12-Stage DevSecOps Pipeline

The delivery workflow executes via GitHub Actions (`.github/workflows/devsecops-ci.yml`). Stages 1 to 10 run on every push and pull request. Stages 11 and 12 trigger on merge to the protected `main` branch.

```mermaid
flowchart LR
    classDef prStage fill:#1e293b,stroke:#38bdf8,stroke-width:1px,color:#f8fafc,font-size:11px;
    classDef cdStage fill:#1e1b4b,stroke:#a855f7,stroke-width:1.5px,color:#f8fafc,font-size:11px;
    classDef gate fill:#064e3b,stroke:#10b981,stroke-width:1.5px,color:#ffffff,font-weight:bold,font-size:11px;

    subgraph CI ["Continuous Integration (Runs on every Push & PR)"]
        direction LR
        S1["01 Gitleaks"]:::prStage --> S2["02 ESLint"]:::prStage --> S3["03 Prettier"]:::prStage
        S3 --> S4["04 Hadolint"]:::prStage --> S5["05 Vitest"]:::prStage --> S6["06 SonarCloud"]:::prStage
        S6 --> S7["07 Snyk"]:::prStage --> S8["08 Docker Build"]:::prStage --> S9["09 Trivy"]:::prStage --> S10["10 ShellCheck"]:::prStage
    end

    S10 ==> PR_GATE{{"Peer Review<br/>& CI Gate"}}:::gate
    PR_GATE ==>|Merge to main| S11["11 ECR Push & Rolling Deploy"]:::cdStage
    S11 ==> S12["12 Smoke Test & Auto-Rollback"]:::cdStage
```

### Continuous Delivery & Rollback Mechanism
* **Stage 11 (Deploy):** Publishes container images tagged with the commit SHA and semantic version (`v1.0.0`) to Amazon ECR. Triggers an Auto Scaling Group Instance Refresh with `MinHealthyPercentage: 50`.
* **Stage 12 (Verification):** Executes `scripts/smoke_test.sh` against the live Application Load Balancer endpoint. If any probe fails, `scripts/rollback.sh` is automatically dispatched to revert the fleet to the previous verified image tag.

---

## 3. Observability & Monitoring

* **CloudWatch Alarms:** Active monitoring of `snapbrand-prod-high-cpu` (triggers alert if CPU > 75% for 2 minutes) and dynamic target tracking scaling thresholds.
* **Amazon SNS:** Immediate email notification to the engineering team upon metric anomalies or health check failures.
* **Application Metrics:** Real-time telemetry exposed via Prometheus-compatible `/metrics` route.

<p align="center">
  <img src="docs/assets/banner.svg" alt="SnapBrand" width="100%">
</p>

# SnapBrand

SnapBrand is a cloud-native microservices application: a React single-page app (frontend service) and a Node.js/Express API (backend service) that dynamically renders brand assets, OpenGraph cards, and handles persistent storage. The application is built to demonstrate production-grade **DevSecOps practices, high availability across multiple availability zones, horizontal auto-scaling, comprehensive observability, and security hardening** on AWS.

**Live Application Endpoint:** [http://snapbrand-prod-alb-1271941775.ap-southeast-2.elb.amazonaws.com/](http://snapbrand-prod-alb-1271941775.ap-southeast-2.elb.amazonaws.com/)

| Service | Technology Stack | Port | Health Endpoint |
|---|---|---|---|
| `frontend` | React 18 + Vite, served by unprivileged Nginx | 8080 (80 on host) | `/healthz` |
| `backend` | Node 20 + Express + TypeScript | 5000 | `/health` & `/metrics` |
| `storage` | JSON document volume store (`/app/data`) | n/a | reported in `/health` |

---

## Architecture & Network Design

The full infrastructure specification is codified in **[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)** and provisioned via CloudFormation (`infra/cloudformation.yml`).

### AWS Multi-AZ Deployment Topology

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

### 12-Stage DevSecOps Pipeline Flow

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

---

## Repository Layout

```
frontend/                  React SPA, Dockerfile, Nginx unprivileged config
backend/                   Express API, Vitest test suite, Dockerfile
infra/cloudformation.yml   AWS CloudFormation template (VPC, ALB, ASG, ECR, CloudWatch, Alarms)
docker-compose.yml         Local developer stack
docker-compose.prod.yml    Production multi-container orchestration
scripts/                   Automation & validation scripts (ShellCheck validated)
.github/workflows/         devsecops-ci.yml (12 stages), manual-rollback.yml
.github/dependabot.yml     Automated dependency security updates
SECURITY.md                Security disclosures and vulnerability reporting
docs/                      Architecture documentation and final submission report (GroupKnights.pdf)
```

---

## Running Locally (One Command)

```bash
cp .env.example .env
docker compose up -d --build
```

* **Frontend:** http://localhost:3000
* **Backend Health:** http://localhost:5000/health
* **Prometheus Metrics:** http://localhost:5000/metrics
* **Seed Credentials:** `creator@snapbrand.io` / `password123`

To stop: `docker compose down`

---

## Automation Shell Scripts

All scripts are written with `set -euo pipefail` error handling and pass ShellCheck without warnings (Pipeline Stage 10):

| Script | Purpose | Execution Context |
|---|---|---|
| `scripts/run_checks.sh` | Local developer pre-commit gate (ShellCheck, Gitleaks, ESLint, Tests, Hadolint) | Local / Pre-commit |
| `scripts/smoke_test.sh <url>` | Live endpoint probe verifying `/health` and API routes with status assertions | **Stage 12 & Rollback** |
| `scripts/deploy.sh <tag>` | Verifies ECR image, updates SSM release tag, triggers rolling ASG refresh | **Stage 11** |
| `scripts/rollback.sh <tag>` | Dispatches immediate ASG launch rollback to previous verified image tag | **Stage 12 (Auto)** |
| `scripts/deploy_stack.sh <email>` | Deploys or updates the CloudFormation stack in `ap-southeast-2` | Cloud Operations |
| `scripts/teardown.sh --yes` | Safely purges ECR images, SSM parameters, and deletes CloudFormation stack | Cloud Operations |
| `scripts/demo_failover.sh <url>` | Terminates an active instance during continuous traffic to prove HA recovery | Drill Verification |
| `scripts/incident_demo.sh inject\|fix` | Injects deliberate 503 failure and validates self-healing ASG recovery | Drill Verification |
| `scripts/load_test.js` | k6 load test script verifying ASG scale-out and scale-in under traffic | Performance Testing |

---

## 12-Stage DevSecOps Pipeline

The workflow in `.github/workflows/devsecops-ci.yml` strictly enforces all 12 stages in order. Stages 1-10 run on every pull request; Stages 11-12 run on merge to `main`:

| # | Stage Name | DevOps Tool | Verification Scope | Gate Condition |
|---|---|---|---|---|
| 01 | Secret Scanning | Gitleaks v8 | Full git repository commit history | Fails on any discovered secret/key |
| 02 | Code Linting | ESLint v8 | TypeScript & React syntax standards | Fails on any lint errors |
| 03 | Code Formatting | Prettier | Code layout & whitespace conventions | Fails on unformatted code |
| 04 | Dockerfile Lint | Hadolint | Container standards & security | Fails on warning or error |
| 05 | Unit Tests & Coverage | Vitest + v8 | Automated test suite execution | Fails on test failure (uploads coverage) |
| 06 | Static Analysis | SonarCloud | Code quality & maintainability | Fails if Quality Gate fails |
| 07 | Dependency Scanning | Snyk / Audit | Vulnerability scanning of npm packages | Fails on HIGH or CRITICAL CVEs |
| 08 | Container Image Build | Docker Buildx | Multi-stage production container build | Fails on build failure |
| 09 | Container Scan | Aqua Trivy | OS packages & runtime container scan | Fails on HIGH or CRITICAL CVEs |
| 10 | Shell Scripting Gate | ShellCheck | Bash scripts static analysis | Fails on syntax or error handling bugs |
| 11 | CD Push & Deploy | AWS ECR & SSM | Pushes immutable tags & rolling refresh | Auto-rollbacks on deployment failure |
| 12 | Smoke Test & Rollback | `smoke_test.sh` | Live synthetic HTTP ALB endpoint probes | Auto-rollbacks if smoke tests fail |

**Branch Protection:** Direct pushes to `main` are strictly blocked. Pull requests require peer review approval from another group member and 100% passing status checks across all CI stages.

---

## High Availability & Infrastructure Choices

* **Multi-AZ Network Isolation:** Instances reside exclusively in private subnets across `ap-southeast-2a` and `ap-southeast-2b`. Inbound traffic is accepted only from the ALB security group on ports 80 and 5000.
* **Closed Port 22:** Port 22 (SSH) is completely closed to the internet. Server management is conducted through AWS Systems Manager (SSM) Session Manager.
* **Auto Scaling & Self-Healing:** The Auto Scaling Group maintains a minimum of 2 instances and scales up to 4 instances based on a 60% average CPU Target Tracking policy.
* **Zero-Downtime Rolling Updates:** ASG Instance Refresh executes with `MinHealthyPercentage: 50`, ensuring at least one healthy instance continues serving live traffic while another instance updates.
* **Observability:** Monitored via CloudWatch alarms (`snapbrand-prod-high-cpu`, target tracking alarms), container logs via `awslogs`, and Amazon SNS email alerts.

---

## Team & Contribution

**Group Name:** The knights of the Round table

| Member Name | University Roll No | Institutional Email | Key Project Ownership |
|---|---|---|---|
| **Jabeen Zahra** (Lead) | `23L-3065` | `kaneezezahra313@gmail.com` | CloudFormation IaC, VPC Network, ALB/ASG setup, Frontend App, Cloud Deployment |
| **Mirfaq Javaid** | `23L-3061` | `mirfaqjavaid@gmail.com` | Backend API, Docker multi-stage builds, unit tests, code review & PR approval |
| **Fatima Ijaz** | `23L-3042` | `f6618568@gmail.com` | 12-stage CI/CD pipeline, security tooling (Gitleaks, Trivy, Snyk), shell automation |

Complete verification screenshots, architecture analysis, incident logs, and operations runbooks are documented in the final submission report: **[docs/GroupKnights.pdf](docs/GroupKnights.pdf)**.

---

## License

MIT License. See [LICENSE](LICENSE) for details.

import os
import shutil
from PIL import Image as PILImage
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Image, Table, TableStyle, PageBreak, HRFlowable
)

def create_report():
    pdf_path = r"E:\Semester 7\DevOps\snapbrand\GroupKnights.pdf"
    alt_pdf_path = r"E:\Semester 7\DevOps\snapbrand\Group_The_Knights_of_the_Round_Table.pdf"
    screenshot_dir = r"E:\Semester 7\DevOps\snapbrand\Report Screenshots"
    
    # Document setup with standard margins, no running header or footer
    doc = SimpleDocTemplate(
        pdf_path,
        pagesize=letter,
        leftMargin=54,
        rightMargin=54,
        topMargin=50,
        bottomMargin=50
    )
    
    styles = getSampleStyleSheet()
    
    # Simple, clean Black & White typography
    black = colors.black
    dark_gray = colors.HexColor("#222222")
    border_gray = colors.HexColor("#444444")
    light_border = colors.HexColor("#CCCCCC")
    
    title_style = ParagraphStyle(
        'CoverTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=19,
        leading=24,
        textColor=black,
        alignment=1,
        spaceAfter=8
    )
    
    subtitle_style = ParagraphStyle(
        'CoverSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=10.5,
        leading=14.5,
        textColor=dark_gray,
        alignment=1,
        spaceAfter=16
    )
    
    h1_style = ParagraphStyle(
        'H1_Custom',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=12.5,
        leading=16,
        textColor=black,
        spaceBefore=10,
        spaceAfter=6,
        keepWithNext=True
    )

    h2_style = ParagraphStyle(
        'H2_Custom',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=10,
        leading=13.5,
        textColor=black,
        spaceBefore=8,
        spaceAfter=3,
        keepWithNext=True
    )
    
    body_style = ParagraphStyle(
        'Body_Custom',
        parent=styles['BodyText'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=12.5,
        textColor=black,
        spaceAfter=6
    )

    bullet_style = ParagraphStyle(
        'Bullet_Custom',
        parent=body_style,
        leftIndent=12,
        bulletIndent=4,
        spaceAfter=3
    )

    callout_style = ParagraphStyle(
        'Callout_Custom',
        parent=body_style,
        fontSize=8.5,
        leading=12,
        textColor=dark_gray
    )
    
    table_cell_style = ParagraphStyle(
        'TableCell',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8,
        leading=11,
        textColor=black
    )

    table_cell_center = ParagraphStyle(
        'TableCellCenter',
        parent=table_cell_style,
        alignment=1
    )
    
    table_header_style = ParagraphStyle(
        'TableHeader',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8.5,
        leading=11.5,
        textColor=black
    )

    table_header_center = ParagraphStyle(
        'TableHeaderCenter',
        parent=table_header_style,
        alignment=1
    )

    caption_style = ParagraphStyle(
        'Caption',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8,
        leading=11,
        textColor=dark_gray,
        alignment=1,
        spaceBefore=3,
        spaceAfter=10
    )

    story = []

    def make_image(filename, caption_text, max_w=490, max_h=230):
        img_path = os.path.join(screenshot_dir, filename)
        if not os.path.exists(img_path):
            return [Paragraph(f"[Image Missing: {filename}]", caption_style)]
        
        with PILImage.open(img_path) as im:
            orig_w, orig_h = im.size
            aspect = orig_h / float(orig_w)
            
            calc_w = max_w
            calc_h = calc_w * aspect
            if calc_h > max_h:
                calc_h = max_h
                calc_w = calc_h / aspect
                
        elements = [
            Image(img_path, width=calc_w, height=calc_h),
            Spacer(1, 2),
            Paragraph(caption_text, caption_style),
            Spacer(1, 2)
        ]
        return elements

    # =========================================================================
    # PAGE 1: COVER PAGE
    # =========================================================================
    story.append(Spacer(1, 20))
    story.append(Paragraph("SnapBrand: Containerized Microservices Deployment on AWS with 12-Stage DevSecOps Pipeline", title_style))
    story.append(Paragraph("A Multi-AZ Web Application with Automated CI/CD, Rolling Updates, Smoke Tests, and Security Scanning", subtitle_style))
    story.append(Spacer(1, 15))

    # Group Information Box
    group_box_data = [
        [
            Paragraph("<b>Group Name:</b> The knights of the Round table", table_cell_style),
            Paragraph("<b>Region:</b> AWS Sydney (ap-southeast-2)", table_cell_style)
        ],
        [
            Paragraph("<b>GitHub:</b> https://github.com/jabeen-zahra/SnapBrand", table_cell_style),
            Paragraph("<b>Branch:</b> main (Protected with reviews & CI checks)", table_cell_style)
        ],
        [
            Paragraph("<b>Live ALB URL:</b> http://snapbrand-prod-alb-1271941775.ap-southeast-2.elb.amazonaws.com", table_cell_style),
            Paragraph("<b>Status:</b> Live and serving traffic (HTTP 200)", table_cell_style)
        ]
    ]
    t_box = Table(group_box_data, colWidths=[270, 234])
    t_box.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.white),
        ('BOX', (0,0), (-1,-1), 1, black),
        ('INNERGRID', (0,0), (-1,-1), 0.5, light_border),
        ('TOPPADDING', (0,0), (-1,-1), 5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
    ]))
    story.append(t_box)
    story.append(Spacer(1, 16))

    # Team Members Table
    story.append(Paragraph("<b>Team Members & Responsibilities</b>", h2_style))
    member_table_data = [
        [
            Paragraph("<b>Member Name</b>", table_header_style),
            Paragraph("<b>Roll No</b>", table_header_center),
            Paragraph("<b>Email</b>", table_header_style),
            Paragraph("<b>Key Responsibilities</b>", table_header_style),
            Paragraph("<b>Share</b>", table_header_center)
        ],
        [
            Paragraph("Jabeen Zahra (Lead)", table_cell_style),
            Paragraph("23L-3065", table_cell_center),
            Paragraph("kaneezezahra313@gmail.com", table_cell_style),
            Paragraph("CloudFormation template, VPC network design, ALB and ASG setup, Frontend React app, AWS deployment", table_cell_style),
            Paragraph("34%", table_cell_center)
        ],
        [
            Paragraph("Mirfaq Javaid", table_cell_style),
            Paragraph("23L-3061", table_cell_center),
            Paragraph("mirfaqjavaid@gmail.com", table_cell_style),
            Paragraph("Backend API implementation, Docker multi-stage builds, unit tests, code review and PR approvals", table_cell_style),
            Paragraph("33%", table_cell_center)
        ],
        [
            Paragraph("Fatima Ijaz", table_cell_style),
            Paragraph("23L-3042", table_cell_center),
            Paragraph("f6618568@gmail.com", table_cell_style),
            Paragraph("GitHub Actions 12-stage pipeline setup, security scanning (Gitleaks, Trivy, Snyk), shell scripts, automated rollback", table_cell_style),
            Paragraph("33%", table_cell_center)
        ]
    ]
    t_members = Table(member_table_data, colWidths=[95, 55, 125, 195, 34])
    t_members.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.white),
        ('BOX', (0,0), (-1,-1), 1, black),
        ('LINEBELOW', (0,0), (-1,0), 1, black),
        ('INNERGRID', (0,0), (-1,-1), 0.5, light_border),
        ('TOPPADDING', (0,0), (-1,-1), 5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5),
        ('LEFTPADDING', (0,0), (-1,-1), 5),
        ('RIGHTPADDING', (0,0), (-1,-1), 5),
    ]))
    story.append(t_members)
    story.append(Spacer(1, 16))

    # Project Summary
    summary_text = (
        "<b>Project Summary:</b> For our DevOps final project, we designed and deployed SnapBrand, a microservices "
        "application that lets users create and preview brand assets. The system consists of a React frontend and an Express "
        "backend running in Docker containers on AWS. To meet the project requirements, we deployed the application across two "
        "Availability Zones behind an Application Load Balancer with an Auto Scaling Group, keeping the instances in private subnets. "
        "We also built a 12-stage GitHub Actions CI/CD pipeline that enforces security checks on every pull request and automatically "
        "deploys new versions to AWS when changes are merged into main."
    )
    t_summary = Table([[Paragraph(summary_text, callout_style)]], colWidths=[504])
    t_summary.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.white),
        ('BOX', (0,0), (-1,-1), 1, border_gray),
        ('TOPPADDING', (0,0), (-1,-1), 8),
        ('BOTTOMPADDING', (0,0), (-1,-1), 8),
        ('LEFTPADDING', (0,0), (-1,-1), 10),
        ('RIGHTPADDING', (0,0), (-1,-1), 10),
    ]))
    story.append(t_summary)

    story.append(PageBreak())

    # =========================================================================
    # PAGE 2: ARCHITECTURE OVERVIEW & TABLE
    # =========================================================================
    story.append(Paragraph("1. System Architecture & AWS Infrastructure", h1_style))
    story.append(Paragraph(
        "We wrote an Infrastructure as Code template using AWS CloudFormation (infra/cloudformation.yml) to provision all resources. "
        "The architecture is deployed inside a dedicated Virtual Private Cloud (VPC) with network CIDR 10.0.0.0/16 across two "
        "separate Availability Zones in the Sydney region (ap-southeast-2a and ap-southeast-2b). This multi-zone layout prevents "
        "single points of failure and keeps the application online during maintenance or zonal disruptions.",
        body_style
    ))
    story.append(Paragraph(
        "The Application Load Balancer sits in the public subnets to receive internet traffic on port 80, while all application EC2 "
        "instances run inside private subnets without public IP addresses. Outbound internet access for instances (such as pulling "
        "container updates or packages) is routed securely through a NAT Gateway in the public subnet.",
        body_style
    ))
    story.append(Spacer(1, 4))
    
    arch_table_data = [
        [Paragraph("<b>Component Layer</b>", table_header_style), Paragraph("<b>AWS Configuration Details</b>", table_header_style), Paragraph("<b>Purpose & Operational Role</b>", table_header_style)],
        [
            Paragraph("VPC & Subnets", table_cell_style),
            Paragraph("10.0.0.0/16 VPC with 2 public subnets (10.0.1.0/24, 10.0.2.0/24) and 2 private subnets (10.0.10.0/24, 10.0.20.0/24).", table_cell_style),
            Paragraph("Provides network isolation. Public subnets hold the ALB; private subnets hold the EC2 fleet with NAT egress.", table_cell_style)
        ],
        [
            Paragraph("Load Balancer (ALB)", table_cell_style),
            Paragraph("Internet-facing Application Load Balancer in public subnets with health check targeting /health every 15s.", table_cell_style),
            Paragraph("Accepts HTTP traffic on port 80 and balances incoming requests across healthy private instances.", table_cell_style)
        ],
        [
            Paragraph("Auto Scaling Group", table_cell_style),
            Paragraph("Spans both availability zones. Minimum 2 instances, maximum 4 instances, target tracking policy at 60% average CPU.", table_cell_style),
            Paragraph("Monitors fleet health, automatically replaces terminated instances, and adds capacity under load.", table_cell_style)
        ],
        [
            Paragraph("Container Registries", table_cell_style),
            Paragraph("Two Amazon ECR repositories (frontend and backend) with immutable tags and automated scan-on-push enabled.", table_cell_style),
            Paragraph("Stores production Docker images tagged with git commit SHA and semantic version (e.g. v1.0.0).", table_cell_style)
        ],
        [
            Paragraph("Security Groups", table_cell_style),
            Paragraph("Port 22 (SSH) is completely closed. Inbound traffic to EC2 is strictly restricted to the ALB security group on ports 80 and 5000.", table_cell_style),
            Paragraph("Blocks direct internet scans. Administrative access is performed securely via AWS Systems Manager (SSM).", table_cell_style)
        ],
        [
            Paragraph("CloudWatch Alarms", table_cell_style),
            Paragraph("CloudWatch CPU alarm (snapbrand-prod-high-cpu), target tracking alarms, and an SNS email notification topic.", table_cell_style),
            Paragraph("Notifies the engineering team if CPU exceeds 75% or if healthy host count drops unexpectedly.", table_cell_style)
        ]
    ]
    t_arch = Table(arch_table_data, colWidths=[105, 205, 194])
    t_arch.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.white),
        ('BOX', (0,0), (-1,-1), 1, black),
        ('LINEBELOW', (0,0), (-1,0), 1, black),
        ('INNERGRID', (0,0), (-1,-1), 0.5, light_border),
        ('TOPPADDING', (0,0), (-1,-1), 5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5),
        ('LEFTPADDING', (0,0), (-1,-1), 5),
        ('RIGHTPADDING', (0,0), (-1,-1), 5),
    ]))
    story.append(t_arch)

    story.append(PageBreak())

    # =========================================================================
    # PAGE 3: 12-STAGE PIPELINE SPECIFICATION
    # =========================================================================
    story.append(Paragraph("2. 12-Stage DevSecOps Pipeline Specification", h1_style))
    story.append(Paragraph(
        "Our pipeline is implemented in .github/workflows/devsecops-ci.yml using GitHub Actions. It enforces security and code quality "
        "at every step. Stages 1 through 10 run automatically on every pull request and commit push. A failure at any stage stops the run "
        "and blocks the pull request from being merged. Once reviewed and merged into main, Stages 11 and 12 run automatically to deploy "
        "the update and verify it with a smoke test.",
        body_style
    ))
    story.append(Spacer(1, 4))

    # Pipeline Table with properly centered and padded numbering column
    pipe_table_data = [
        [
            Paragraph("<b>#</b>", table_header_center),
            Paragraph("<b>Stage Name</b>", table_header_style),
            Paragraph("<b>Tool</b>", table_header_style),
            Paragraph("<b>What It Checks & Failure Condition</b>", table_header_style),
            Paragraph("<b>Trigger</b>", table_header_center)
        ],
        [
            Paragraph("01", table_cell_center),
            Paragraph("Secret Scanning", table_cell_style),
            Paragraph("Gitleaks v8", table_cell_style),
            Paragraph("Scans full git history for leaked credentials, passwords, or AWS keys; fails if any secret is found.", table_cell_style),
            Paragraph("Push / PR", table_cell_center)
        ],
        [
            Paragraph("02", table_cell_center),
            Paragraph("Code Linting", table_cell_style),
            Paragraph("ESLint v8", table_cell_style),
            Paragraph("Checks frontend and backend TypeScript code for syntax mistakes and code quality standards.", table_cell_style),
            Paragraph("Push / PR", table_cell_center)
        ],
        [
            Paragraph("03", table_cell_center),
            Paragraph("Formatting Check", table_cell_style),
            Paragraph("Prettier", table_cell_style),
            Paragraph("Verifies that code styling and file formatting are consistent across the entire codebase.", table_cell_style),
            Paragraph("Push / PR", table_cell_center)
        ],
        [
            Paragraph("04", table_cell_center),
            Paragraph("Dockerfile Lint", table_cell_style),
            Paragraph("Hadolint", table_cell_style),
            Paragraph("Validates Dockerfile best practices: non-root user, pinned base images, and clean cache handling.", table_cell_style),
            Paragraph("Push / PR", table_cell_center)
        ],
        [
            Paragraph("05", table_cell_center),
            Paragraph("Unit Tests", table_cell_style),
            Paragraph("Vitest + v8", table_cell_style),
            Paragraph("Executes backend unit/integration tests and generates an automated code coverage report.", table_cell_style),
            Paragraph("Push / PR", table_cell_center)
        ],
        [
            Paragraph("06", table_cell_center),
            Paragraph("Static Analysis", table_cell_style),
            Paragraph("SonarCloud", table_cell_style),
            Paragraph("Scans code quality, security hotspots, and maintainability against defined project quality gates.", table_cell_style),
            Paragraph("Push / PR", table_cell_center)
        ],
        [
            Paragraph("07", table_cell_center),
            Paragraph("Dependency Scan", table_cell_style),
            Paragraph("Snyk / Audit", table_cell_style),
            Paragraph("Scans third-party npm packages for known vulnerabilities (CVEs); flags high and critical issues.", table_cell_style),
            Paragraph("Push / PR", table_cell_center)
        ],
        [
            Paragraph("08", table_cell_center),
            Paragraph("Docker Build", table_cell_style),
            Paragraph("Docker Buildx", table_cell_style),
            Paragraph("Builds multi-stage container images for both frontend and backend microservices.", table_cell_style),
            Paragraph("Push / PR", table_cell_center)
        ],
        [
            Paragraph("09", table_cell_center),
            Paragraph("Container Scan", table_cell_style),
            Paragraph("Aqua Trivy", table_cell_style),
            Paragraph("Scans built container images for OS packages and library vulnerabilities before pushing.", table_cell_style),
            Paragraph("Push / PR", table_cell_center)
        ],
        [
            Paragraph("10", table_cell_center),
            Paragraph("ShellCheck Gate", table_cell_style),
            Paragraph("ShellCheck", table_cell_style),
            Paragraph("Performs static analysis on all bash scripts to ensure strict error handling (set -euo pipefail).", table_cell_style),
            Paragraph("Push / PR", table_cell_center)
        ],
        [
            Paragraph("11", table_cell_center),
            Paragraph("Rolling Deploy", table_cell_style),
            Paragraph("AWS ECR / SSM", table_cell_style),
            Paragraph("Pushes immutable image tags to ECR and triggers an ASG instance refresh for a rolling zero-downtime update.", table_cell_style),
            Paragraph("Merge to main", table_cell_center)
        ],
        [
            Paragraph("12", table_cell_center),
            Paragraph("Smoke Test", table_cell_style),
            Paragraph("smoke_test.sh", table_cell_style),
            Paragraph("Tests the live ALB endpoint; triggers an automatic rollback if health probes return non-200 responses.", table_cell_style),
            Paragraph("Merge to main", table_cell_center)
        ]
    ]
    t_pipe = Table(pipe_table_data, colWidths=[28, 95, 75, 236, 70])
    t_pipe.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.white),
        ('BOX', (0,0), (-1,-1), 1, black),
        ('LINEBELOW', (0,0), (-1,0), 1, black),
        ('INNERGRID', (0,0), (-1,-1), 0.5, light_border),
        ('TOPPADDING', (0,0), (-1,-1), 3.5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 3.5),
        ('LEFTPADDING', (0,0), (-1,-1), 4),
        ('RIGHTPADDING', (0,0), (-1,-1), 4),
        ('ALIGN', (0,0), (0,-1), 'CENTER'),
        ('ALIGN', (4,0), (4,-1), 'CENTER'),
    ]))
    story.append(t_pipe)

    story.append(PageBreak())

    # =========================================================================
    # PAGE 4: BRANCH PROTECTION EVIDENCE
    # =========================================================================
    story.append(Paragraph("3. Version Control & Branch Protection Rules", h1_style))
    story.append(Paragraph(
        "To satisfy Requirement 1, all our project code is kept in a single repository with protected branch rulesets. "
        "Direct pushes to main are blocked, force-pushes are disabled, and every change must come through a pull request "
        "that has passed all automated status checks and received at least one peer approval.",
        body_style
    ))
    
    story.extend(make_image(
        "Screenshot 2026-11-25 002641.png",
        "Figure 1: GitHub Ruleset settings showing branch protection rules applied to the main branch.",
        max_h=195
    ))
    
    story.extend(make_image(
        "Screenshot 2026-11-25 002650.png",
        "Figure 2: Active protection rules requiring pull request reviews, passing status checks, and blocking force pushes.",
        max_h=195
    ))

    story.append(PageBreak())

    # =========================================================================
    # PAGE 5: DELIBERATE FAILURE & PR APPROVAL
    # =========================================================================
    story.append(Paragraph("4. Pull Request Security Gate & Peer Review", h1_style))
    story.append(Paragraph(
        "To test that our CI pipeline genuinely blocks bad code, we opened PR #1 with deliberate test failures. As shown below, "
        "GitHub successfully blocked the merge button until the issues were resolved. Afterwards, PR #2 with the complete implementation "
        "was reviewed, verified, and approved by team member Mirfaq Javaid before merging into main.",
        body_style
    ))

    story.extend(make_image(
        "Screenshot 2026-11-25 005428.png",
        "Figure 3: Deliberate failure test (PR #1): GitHub blocks the merge button because the required security checks failed.",
        max_h=195
    ))

    story.extend(make_image(
        "Screenshot 2026-11-25 143617.png",
        "Figure 4: Peer review on PR #2: Changes approved by Mirfaq Javaid and successfully merged into main.",
        max_h=130
    ))

    story.append(PageBreak())

    # =========================================================================
    # PAGE 6: 10-STAGE CI PIPELINE GRAPH
    # =========================================================================
    story.append(Paragraph("5. CI Pipeline Execution (All 10 Stages Green)", h1_style))
    story.append(Paragraph(
        "This screenshot shows workflow run #45569621457 on PR #2. All 10 pre-merge security and quality stages ran sequentially "
        "as separate jobs, passing completely in 4 minutes and 13 seconds without skipping any gate or lowering thresholds.",
        body_style
    ))

    story.extend(make_image(
        "Screenshot 2026-11-26 111706.png",
        "Figure 5: GitHub Actions run showing all 10 stages (Gitleaks, ESLint, Prettier, Hadolint, Unit Tests, SonarCloud, Snyk, Docker Build, Trivy, ShellCheck) passing with green checkmarks.",
        max_h=230
    ))

    story.append(Spacer(1, 4))
    story.append(Paragraph(
        "Note: Stages 11 and 12 are skipped during pull requests and only run when code is merged into main.",
        callout_style
    ))

    story.append(PageBreak())

    # =========================================================================
    # PAGE 7: CLOUDFORMATION & ECR IMMUTABILITY
    # =========================================================================
    story.append(Paragraph("6. CloudFormation Stack & Amazon ECR", h1_style))
    story.append(Paragraph(
        "We deployed the infrastructure using AWS CloudFormation (stack name: snapbrand-prod). Our Docker images are pushed "
        "to Amazon ECR with tag immutability enabled, ensuring that published images cannot be overwritten or modified.",
        body_style
    ))

    story.extend(make_image(
        "Screenshot 2026-11-25 090120.png",
        "Figure 6: CloudFormation stack outputs showing provisioned ECR repository URIs, ALB DNS name, and Target Group ARN.",
        max_h=195
    ))

    story.extend(make_image(
        "Screenshot 2026-11-26 112122.png",
        "Figure 7: Amazon ECR repository (snapbrand-backend) showing Tag Immutability enabled and scan-on-push configured.",
        max_h=195
    ))

    story.append(PageBreak())

    # =========================================================================
    # PAGE 8: MULTI-AZ EC2 & SECURITY GROUP
    # =========================================================================
    story.append(Paragraph("7. Multi-AZ Deployment & Security Hardening", h1_style))
    story.append(Paragraph(
        "The application runs on EC2 instances distributed across two Availability Zones (ap-southeast-2a and ap-southeast-2b). "
        "To follow security best practices, port 22 (SSH) is completely closed to the internet; instances only accept traffic "
        "from the Application Load Balancer on ports 80 and 5000.",
        body_style
    ))

    story.extend(make_image(
        "Screenshot 2026-11-25 114507.png",
        "Figure 8: EC2 console showing 2 healthy instances running across ap-southeast-2a and ap-southeast-2b with 3/3 checks passed.",
        max_h=190
    ))

    story.extend(make_image(
        "Screenshot 2026-11-26 112313.png",
        "Figure 9: Security group inbound rules: Port 22 is closed; only ports 80 and 5000 from the ALB security group are allowed.",
        max_h=190
    ))

    story.append(PageBreak())

    # =========================================================================
    # PAGE 9: AUTOSCALING & CLOUDWATCH ALARMS
    # =========================================================================
    story.append(Paragraph("8. Auto Scaling & CloudWatch Monitoring", h1_style))
    story.append(Paragraph(
        "We configured an Auto Scaling Group with a target tracking policy that maintains average CPU utilization at 60%. "
        "CloudWatch alarms monitor instance health and high CPU conditions, sending an alert via SNS if thresholds are exceeded.",
        body_style
    ))

    story.extend(make_image(
        "Screenshot 2026-11-26 112537.png",
        "Figure 10: Auto Scaling Group policy configured for target tracking at 60% CPU utilization with min 2 and max 4 instances.",
        max_h=180
    ))

    story.extend(make_image(
        "Screenshot 2026-11-26 112935.png",
        "Figure 11: CloudWatch Alarms console showing snapbrand-prod-high-cpu and target tracking scale-out/scale-in alarms.",
        max_h=180
    ))

    story.append(PageBreak())

    # =========================================================================
    # PAGE 10: LIVE APPLICATION & FINDINGS REPORT
    # =========================================================================
    story.append(Paragraph("9. Live Web Application", h1_style))
    story.extend(make_image(
        "Screenshot 2026-11-25 115805.png",
        "Figure 12: Live SnapBrand Studio web application accessible through the public Application Load Balancer endpoint.",
        max_h=175
    ))

    story.append(Paragraph("10. Findings Report (Challenges & Lessons Learned)", h1_style))
    story.append(Paragraph(
        "During this project, we ran into several practical issues when connecting all parts of the DevSecOps pipeline and AWS infrastructure. "
        "Here is a summary of the main problems we faced and how we solved them:",
        body_style
    ))
    
    findings_data = [
        [Paragraph("<b>Problem Encountered</b>", table_header_style), Paragraph("<b>What Caused It</b>", table_header_style), Paragraph("<b>How We Fixed It</b>", table_header_style)],
        [
            Paragraph("Gitleaks false positives", table_cell_style),
            Paragraph("Gitleaks scanned the entire git history and flagged test seed passwords in backend mock data.", table_cell_style),
            Paragraph("Created a custom .gitleaks.toml configuration file to allowlist test fixtures while still catching real secrets.", table_cell_style)
        ],
        [
            Paragraph("ALB 502 Bad Gateway", table_cell_style),
            Paragraph("New instances reported 502 because the Node.js backend took a few seconds to start after instance boot.", table_cell_style),
            Paragraph("Updated the EC2 UserData script to install nodejs properly, configure a systemd service, and wait for health checks before joining the target group.", table_cell_style)
        ],
        [
            Paragraph("Trivy base image CVEs", table_cell_style),
            Paragraph("The container security scanner found vulnerabilities in older base images.", table_cell_style),
            Paragraph("Switched all Dockerfiles to pinned minimal images (node:20-alpine3.20) and created non-root users.", table_cell_style)
        ],
        [
            Paragraph("Zero-downtime deployments", table_cell_style),
            Paragraph("Terminating old instances all at once caused temporary downtime during updates.", table_cell_style),
            Paragraph("Configured Auto Scaling Group instance refresh with MinHealthyPercentage=50 so one healthy instance always serves traffic.", table_cell_style)
        ]
    ]
    t_find = Table(findings_data, colWidths=[115, 185, 204])
    t_find.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.white),
        ('BOX', (0,0), (-1,-1), 1, black),
        ('LINEBELOW', (0,0), (-1,0), 1, black),
        ('INNERGRID', (0,0), (-1,-1), 0.5, light_border),
        ('TOPPADDING', (0,0), (-1,-1), 4),
        ('BOTTOMPADDING', (0,0), (-1,-1), 4),
        ('LEFTPADDING', (0,0), (-1,-1), 5),
        ('RIGHTPADDING', (0,0), (-1,-1), 5),
    ]))
    story.append(t_find)
    story.append(Spacer(1, 6))

    story.append(Paragraph("<b>Key Lessons Learned:</b>", h2_style))
    story.append(Paragraph("* <b>Shift-Left Security:</b> Catching secrets and vulnerable dependencies in PR stages is much easier than fixing them after deployment.", bullet_style))
    story.append(Paragraph("* <b>Immutable Images:</b> Tagging container images with git commit SHAs and version numbers makes it straightforward to trace and rollback changes.", bullet_style))
    story.append(Paragraph("* <b>High Availability in Practice:</b> Spreading workloads across multiple availability zones and automating health checks prevents single points of failure.", bullet_style))

    story.append(PageBreak())

    # =========================================================================
    # PAGE 11: INCIDENT DRILL & RUNBOOK
    # =========================================================================
    story.append(Paragraph("11. Failure Recovery & Incident Drill", h1_style))
    story.append(Paragraph(
        "To verify that our deployment handles failures gracefully, we ran an incident drill using scripts/incident_demo.sh. "
        "We simulated a bad release by making one instance return 503 errors on /health. The Application Load Balancer stopped "
        "sending requests to the failing instance within 30 seconds, routing all user traffic to the remaining healthy instance. "
        "The Auto Scaling Group then automatically terminated the unhealthy instance and spun up a fresh one. We also tested "
        "scripts/rollback.sh, which successfully restored the previous known-good version without downtime.",
        body_style
    ))
    story.append(Spacer(1, 6))

    story.append(Paragraph("12. How to Run & Operate the Project", h1_style))
    
    story.append(Paragraph("<b>A. Running Locally with Docker Compose:</b>", h2_style))
    story.append(Paragraph("To test the application on a local machine with one command:", body_style))
    local_cmd = (
        "<code>cp .env.example .env<br/>"
        "docker compose up -d --build<br/>"
        "# Frontend: http://localhost:3000 | API Health: http://localhost:5000/health</code>"
    )
    t_cmd1 = Table([[Paragraph(local_cmd, table_cell_style)]], colWidths=[504])
    t_cmd1.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.white),
        ('BOX', (0,0), (-1,-1), 1, border_gray),
        ('TOPPADDING', (0,0), (-1,-1), 5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
    ]))
    story.append(t_cmd1)
    story.append(Spacer(1, 6))

    story.append(Paragraph("<b>B. Deploying the CloudFormation Stack:</b>", h2_style))
    story.append(Paragraph("To launch the complete infrastructure on AWS from scratch:", body_style))
    cf_cmd = (
        "<code>aws cloudformation create-stack \\<br/>"
        "  --stack-name snapbrand-prod \\<br/>"
        "  --template-body file://infra/cloudformation.yml \\<br/>"
        "  --parameters ParameterKey=EnvironmentName,ParameterValue=snapbrand-prod \\<br/>"
        "  --capabilities CAPABILITY_IAM CAPABILITY_NAMED_IAM \\<br/>"
        "  --region ap-southeast-2</code>"
    )
    t_cmd2 = Table([[Paragraph(cf_cmd, table_cell_style)]], colWidths=[504])
    t_cmd2.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.white),
        ('BOX', (0,0), (-1,-1), 1, border_gray),
        ('TOPPADDING', (0,0), (-1,-1), 5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
    ]))
    story.append(t_cmd2)
    story.append(Spacer(1, 6))

    story.append(Paragraph("<b>C. Clean Teardown:</b>", h2_style))
    story.append(Paragraph("To delete all created cloud resources cleanly without leaving orphaned items:", body_style))
    tear_cmd = "<code>./scripts/teardown.sh --yes   # Deletes ECR images, SSM parameters, and the CloudFormation stack</code>"
    t_cmd3 = Table([[Paragraph(tear_cmd, table_cell_style)]], colWidths=[504])
    t_cmd3.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.white),
        ('BOX', (0,0), (-1,-1), 1, border_gray),
        ('TOPPADDING', (0,0), (-1,-1), 5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
    ]))
    story.append(t_cmd3)
    story.append(Spacer(1, 10))

    # Build the document without any header/footer canvas
    doc.build(story)
    print(f"Report generated successfully: {pdf_path}")
    
    # Copy as alternative name too
    shutil.copyfile(pdf_path, alt_pdf_path)
    print(f"Duplicate copy created: {alt_pdf_path}")

if __name__ == '__main__':
    create_report()

# GraphQL Serverless Architecture with RDS Integration

## Overview
React, TypeScript, Node.js, GraphQL and PostgreSQL application deployed on AWS.

## Live URLs
- Frontend: https://d1bt071tziu31y.cloudfront.net
- GraphQL API: https://d4pv47tdhzlbi.cloudfront.net/
- Health Check: https://d4pv47tdhzlbi.cloudfront.net/health

## Technology Stack
- Frontend: React, TypeScript, Vite
- Backend: Node.js, Express, Apollo Server, GraphQL
- Database: Amazon RDS PostgreSQL
- Compute: Amazon ECS Fargate and AWS Lambda
- Container Registry: Amazon ECR
- Storage and CDN: Amazon S3 and CloudFront
- Security: IAM, Secrets Manager, GitHub OIDC
- Monitoring: CloudWatch and SNS
- CI/CD: GitHub Actions

## Features
- Employee listing using GraphQL queries
- Add and edit employees using GraphQL mutations
- Real-time employee-added WebSocket subscription
- PostgreSQL database integration
- Automated frontend and backend deployment
- CloudWatch alarms and SNS email notifications

## Architecture
1. React frontend is hosted on S3 and delivered through CloudFront.
2. CloudFront forwards API traffic to the Application Load Balancer.
3. ALB routes requests to the ECS Fargate backend.
4. Backend connects to private RDS PostgreSQL.
5. Secrets Manager stores database credentials.
6. GitHub Actions deploys application updates.
7. CloudWatch monitors resources and SNS sends email alerts.

## Deployment
Push changes to the main branch. GitHub Actions builds the application, pushes the backend image to ECR, updates ECS, uploads frontend files to S3 and invalidates CloudFront.

## Important Note
GraphQL subscriptions currently use in-memory PubSub. A shared event broker is recommended for multi-task ECS deployments.

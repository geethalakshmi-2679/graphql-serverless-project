

\# GraphQL-Based Serverless Architecture with RDS Integration



\## 1. Project Overview



This project demonstrates a GraphQL-based employee management application using React, Node.js, TypeScript and AWS services.



The application allows users to retrieve employee information and add new employees through GraphQL queries and mutations.



\## 2. Architecture Components



\### Frontend – React

\- React with TypeScript.

\- Provides the employee management user interface.

\- Communicates with the GraphQL backend using HTTP requests.

\- Displays employee records and supports adding employees.



\### GraphQL Backend – Node.js

\- Developed using TypeScript and Apollo Server.

\- Defines GraphQL schema, queries and mutations.

\- Processes employee-related requests.

\- Connects to PostgreSQL using the `pg` package.



\### AWS Lambda

\- TypeScript-based Lambda handlers.

\- Includes handlers for retrieving employees, retrieving an employee by ID and adding employees.

\- Designed to support serverless backend operations.



\### Amazon ECS Fargate

\- Intended to host the private GraphQL server.

\- Provides container-based server hosting without managing EC2 instances.

\- Intended to run inside a private VPC network.



\### Amazon RDS

\- PostgreSQL database for employee information.

\- Intended to run in private subnets.

\- Accessible only by authorized backend services through security groups.



\### AWS Secrets Manager

\- Intended to store database credentials securely.

\- Backend services retrieve secrets through IAM-authorized access.



\### Amazon CloudWatch

\- Intended for application logs, metrics and alarms.

\- Monitors Lambda functions, ECS tasks and RDS.



\## 3. Application Workflow



1\. User opens the React frontend.

2\. User views the employee list or submits a new employee.

3\. Frontend sends a GraphQL request to the backend.

4\. GraphQL resolvers process the request.

5\. Backend accesses employee data.

6\. In database mode, PostgreSQL stores and retrieves employee records.

7\. The response is returned to the frontend.



\## 4. CI/CD Pipeline



GitHub Actions is configured to:



1\. Check out the source code.

2\. Set up Node.js 22.

3\. Install frontend dependencies.

4\. Build the React frontend.

5\. Install backend dependencies.

6\. Build the TypeScript backend.



The current workflow validates builds. AWS deployment automation is not yet configured.



\## 5. Security Design



\- Use IAM roles with least-privilege permissions.

\- Keep RDS in private subnets.

\- Restrict database access through security groups.

\- Store database credentials in AWS Secrets Manager.

\- Avoid committing `.env` files or credentials to GitHub.

\- Use HTTPS for production frontend and API communication.



\## 6. Current Implementation Status



| Component | Status |

|---|---|

| React frontend | Implemented and tested locally |

| GraphQL backend | Implemented and tested locally |

| Employee queries | Tested |

| Add employee mutation | Tested |

| PostgreSQL integration | Code prepared; live database not tested |

| Lambda handlers | Created; AWS deployment not tested |

| ECS Fargate | Architecture planned |

| RDS | Architecture planned |

| GitHub Actions | Frontend and backend builds successful |

| CloudWatch | Planned |

| Secrets Manager | Planned |

| AWS deployment | Not performed |



\## 7. Cost Considerations



The project is currently developed and validated locally, with source code maintained in GitHub.



AWS infrastructure deployment is deferred to avoid incurring cloud charges.




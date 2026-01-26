# Task Manager - Full-Stack DevOps Capstone Project

A comprehensive full-stack Task Manager application built with Spring Boot (Java) and Angular, featuring complete CI/CD pipeline, Docker containerization, Kubernetes deployment, and DevOps best practices.

## 📖 Quick Reference

**Want to get started quickly?** Follow these steps in order:

1. **Install Prerequisites** → See "Step 1: Install Prerequisites"
2. **Clone Repository** → See "Step 2: Clone the Repository"
3. **Run Backend** → See "Step 3: Build and Run Backend"
4. **Run Frontend** → See "Step 4: Build and Run Frontend"
5. **Access Application** → See "Step 5: Access the Application"

**Prefer Docker?** → Jump to "Running with Docker" section

**Want Kubernetes?** → Jump to "Kubernetes Deployment" section

---

## 🎯 Project Overview

This project demonstrates end-to-end DevOps practices including:
- **Full-Stack Application**: Spring Boot REST API + Angular Frontend
- **CI/CD Pipeline**: GitHub Actions with automated testing and deployment
- **Containerization**: Multi-stage Docker builds
- **Orchestration**: Kubernetes deployment manifests (EKS/Minikube)
- **Code Quality**: SonarQube integration
- **Security**: Container scanning with Trivy
- **Monitoring**: Health checks, metrics, Prometheus, and Grafana
- **Artifact Management**: Docker registry and Nexus/Artifactory integration
- **Infrastructure as Code**: Terraform for AWS cloud resources (VPC, EC2, S3)

## 📋 Features

### Application Features
- ✅ Create, Read, Update, Delete (CRUD) tasks
- ✅ Task status management (Pending, In Progress, Completed, Cancelled)
- ✅ Priority levels (Low, Medium, High, Urgent)
- ✅ Due date tracking
- ✅ Task statistics dashboard
- ✅ Overdue task detection
- ✅ Modern, responsive UI
- ✅ Real-time task updates

### DevOps Features
- ✅ Automated CI/CD pipeline
- ✅ Unit and integration tests
- ✅ Static code analysis (SonarQube)
- ✅ Docker multi-stage builds
- ✅ Kubernetes deployment (EKS/Minikube)
- ✅ Health checks and probes
- ✅ Security scanning
- ✅ Automated versioning
- ✅ Release management
- ✅ Infrastructure as Code (Terraform)
- ✅ Monitoring and observability (Prometheus, Grafana)
- ✅ Artifact repository integration (Nexus/Artifactory)

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────┐
│           Frontend (Angular)                     │
│         Port: 4200 (Dev)                        │
└──────────────────┬──────────────────────────────┘
                   │
                   │ HTTP REST API
                   │
┌──────────────────▼──────────────────────────────┐
│         Backend (Spring Boot)                   │
│         Port: 8080                              │
│         - REST Controllers                      │
│         - Service Layer                         │
│         - Repository Layer                      │
│         - H2 Database                           │
└─────────────────────────────────────────────────┘
```

## 🚀 Quick Start Guide

This guide will help you set up and run the Task Manager application on **Mac**, **Windows**, or **Ubuntu/Linux**.

### Step 1: Install Prerequisites

**Required:**
- **Git**: `brew install git` (Mac) | Download from git-scm.com (Windows) | `sudo apt install git` (Linux)
- **Java 17**: `brew install openjdk@17` (Mac) | Download from adoptium.net (Windows) | `sudo apt install openjdk-17-jdk` (Linux)
- **Maven**: `brew install maven` (Mac) | Download from maven.apache.org (Windows) | `sudo apt install maven` (Linux)
- **Node.js 20+**: `brew install node@20` (Mac) | Download from nodejs.org (Windows) | `curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash - && sudo apt install -y nodejs` (Linux)

**Optional:**
- **Docker**: Download Docker Desktop (Mac/Windows) | `curl -fsSL https://get.docker.com -o get-docker.sh && sudo sh get-docker.sh` (Linux)

**Verify:**
```bash
git --version && java -version && mvn -version && node --version && npm --version
```

---

### Step 2: Clone Repository

```bash
git clone https://github.com/<your-username>/capstone.git
cd capstone
```

---

### Step 3: Run Backend

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

**Verify:** Open http://localhost:8080/actuator/health (should show `{"status":"UP"}`)

---

### Step 4: Run Frontend

**Open a new terminal** (keep backend running):

```bash
cd frontend
npm install
npm start
```

**Wait for:** `Angular Live Development Server is listening on localhost:4200`

---

### Step 5: Access Application

- **Frontend**: http://localhost:4200
- **Backend API**: http://localhost:8080/api/tasks
- **Health**: http://localhost:8080/actuator/health
- **H2 Console**: http://localhost:8080/h2-console (JDBC: `jdbc:h2:mem:taskdb`, User: `sa`, Password: empty)

**Stop:** Press `Ctrl + C` in both terminals

---

### Troubleshooting

**Port in use:**
- Mac/Linux: `lsof -i :8080` then `kill -9 <PID>`
- Windows: `netstat -ano | findstr :8080` then `taskkill /PID <PID> /F`
- Or change port in `backend/src/main/resources/application.properties`: `server.port=8081`

**Build fails:**
- Maven: `rm -rf ~/.m2/repository` (Mac/Linux) or delete `C:\Users\<username>\.m2\repository` (Windows)
- npm: `rm -rf node_modules package-lock.json && npm install`

## 🐳 Running with Docker

**Prerequisites:** Docker Desktop (Mac/Windows) or Docker installed (Linux)

```bash
# Build image
docker build -f docker/Dockerfile -t task-manager:latest .

# Run container
docker run -d -p 8080:8080 --name task-manager task-manager:latest

# View logs
docker logs -f task-manager

# Stop and remove
docker rm -f task-manager
```

**Access:** http://localhost:8080

---

## 🐳 Docker Compose

```bash
# Start
docker-compose up -d

# View logs
docker-compose logs -f

# Stop
docker-compose down

# Rebuild
docker-compose up -d --build
```

## ☸️ Kubernetes Deployment

**Install:**
- **kubectl**: `brew install kubectl` (Mac) | Download from kubernetes.io (Windows) | `curl -LO "https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl" && sudo install -o root -g root -m 0755 kubectl /usr/local/bin/kubectl` (Linux)
- **Minikube**: `brew install minikube` (Mac) | Download from minikube.sigs.k8s.io (Windows) | `curl -LO https://storage.googleapis.com/minikube/releases/latest/minikube-linux-amd64 && sudo install minikube-linux-amd64 /usr/local/bin/minikube` (Linux)

**Deploy:**

```bash
# Start Minikube
minikube start

# Build image (using Minikube's Docker)
eval $(minikube docker-env)
docker build -f docker/Dockerfile -t task-manager:latest .

# Deploy
kubectl apply -f kubernetes/

# Check status
kubectl get pods

# Access
minikube service task-manager-service
# Or: kubectl port-forward service/task-manager-service 8080:80

# Cleanup
kubectl delete -f kubernetes/
minikube stop
```

**Helm (Optional):**
```bash
brew install helm  # Mac
helm install task-manager ./helm/task-manager
```

**AWS EKS:**
```bash
aws eks update-kubeconfig --name <cluster-name> --region <region>
kubectl apply -f kubernetes/
```

## 🔄 CI/CD Pipeline

The project includes a comprehensive GitHub Actions CI/CD pipeline (`.github/workflows/ci-cd.yml`) with the following stages:

### Pipeline Stages

1. **Build Backend**
   - Compile Java code with Maven
   - Run unit tests
   - Generate test reports
   - SonarQube code analysis

2. **Build Frontend**
   - Install npm dependencies
   - Run linter
   - Run unit tests
   - Build production bundle

3. **Build Docker Image**
   - Multi-stage Docker build
   - Push to Docker registry
   - Tag with version and SHA

4. **Security Scan**
   - Trivy vulnerability scanning
   - Upload results to GitHub Security

5. **Deploy to Kubernetes**
   - Update deployment manifests
   - Apply to cluster
   - Verify deployment

6. **Release Management**
   - Generate release notes
   - Create GitHub release
   - Tag Docker images

### Setting Up CI/CD

1. **GitHub Secrets** (Required):
   - `DOCKER_USERNAME`: Docker Hub username
   - `DOCKER_PASSWORD`: Docker Hub password/token
   - `SONAR_TOKEN`: SonarCloud token (optional)
   - `KUBECONFIG`: Base64 encoded kubeconfig (for deployment)

2. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

3. **Monitor Pipeline**:
   - Go to GitHub → Actions tab
   - Watch the pipeline execute

## 🧪 Running Tests

**Backend:**
```bash
cd backend
mvn test
mvn test jacoco:report  # Coverage report: target/site/jacoco/index.html
```

**Frontend:**
```bash
cd frontend
npm test  # Interactive
npm test -- --watch=false --browsers=ChromeHeadless  # Headless
npm run test:coverage  # Coverage: coverage/index.html
```

## 📊 Code Quality

**SonarQube:**
1. Create account at https://sonarcloud.io
2. Get token: User → My Account → Security
3. Add to GitHub Secrets: `SONAR_TOKEN`
4. Pipeline runs automatically on push

**Manual scan:**
```bash
cd backend
mvn sonar:sonar -Dsonar.projectKey=task-manager -Dsonar.host.url=https://sonarcloud.io -Dsonar.login=YOUR_TOKEN
```

## 📦 Artifact Management

### Docker Registry

Images are automatically pushed to Docker Hub during CI/CD:
- Image: `your-username/task-manager:latest`
- Tagged versions: `your-username/task-manager:v1.0.0`
- SHA tags: `your-username/task-manager:abc123`

### Maven Artifacts

JAR files are stored as GitHub Actions artifacts:
- Downloadable from workflow runs
- Retention: 7 days (configurable)

### Nexus/Artifactory Integration

For enterprise artifact management, the project supports integration with:
- **Nexus Repository**: Store Maven artifacts and Docker images
- **JFrog Artifactory**: Centralized artifact repository
- Configure in CI/CD pipeline to push artifacts to Nexus/Artifactory
- Supports versioning, retention policies, and artifact promotion

## 🔐 Security

### Security Scanning

- **Trivy**: Container image scanning
- **SonarQube**: Code security analysis
- **Dependency Check**: Maven/NPM vulnerabilities

### Best Practices Implemented

- ✅ Input validation
- ✅ Error handling
- ✅ Health checks
- ✅ Resource limits
- ✅ Security headers (CORS)
- ✅ No hardcoded secrets

## 📈 Monitoring

### Health Endpoints

- **Liveness**: `/actuator/health/liveness`
- **Readiness**: `/actuator/health/readiness`
- **Metrics**: `/actuator/metrics`

### Kubernetes Probes

- **Liveness Probe**: Checks if app is running
- **Readiness Probe**: Checks if app is ready to serve traffic

### Prometheus & Grafana

The application exposes metrics compatible with Prometheus:
- **Prometheus**: Scrapes metrics from `/actuator/prometheus`
- **Grafana**: Visualizes metrics and creates dashboards
- Configure ServiceMonitor for Prometheus Operator
- Set up Grafana dashboards for application monitoring and alerting

## 🎓 Learning Resources

### For Beginners

1. **Spring Boot**: https://spring.io/guides
2. **Angular**: https://angular.io/docs
3. **Docker**: https://docs.docker.com/get-started/
4. **Kubernetes**: https://kubernetes.io/docs/tutorials/
5. **GitHub Actions**: https://docs.github.com/en/actions

### Project-Specific Learning

- Review code comments (extensive documentation)
- Check test files for examples
- Study CI/CD pipeline workflow
- Examine Kubernetes manifests

## 🛠️ Technology Stack

### Backend
- **Java 17**
- **Spring Boot 3.2.0**
- **Spring Data JPA**
- **H2 Database**
- **Maven**
- **JUnit 5**
- **Mockito**

### Frontend
- **Angular 17**
- **TypeScript**
- **RxJS**
- **Karma/Jasmine**

### DevOps
- **Docker**
- **Kubernetes** (EKS/Minikube)
- **GitHub Actions**
- **SonarQube**
- **Trivy**
- **Terraform** (IaC)
- **Helm** (Kubernetes package manager)
- **Prometheus** (Monitoring)
- **Grafana** (Visualization)
- **Nexus/Artifactory** (Artifact repository)

## 📝 API Documentation

### Task Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/{id}` | Get task by ID |
| POST | `/api/tasks` | Create new task |
| PUT | `/api/tasks/{id}` | Update task |
| DELETE | `/api/tasks/{id}` | Delete task |
| GET | `/api/tasks/status/{status}` | Get tasks by status |
| GET | `/api/tasks/priority/{priority}` | Get tasks by priority |
| GET | `/api/tasks/overdue` | Get overdue tasks |
| PATCH | `/api/tasks/{id}/complete` | Mark task as completed |
| GET | `/api/tasks/statistics` | Get task statistics |

### Example Request

```bash
# Create a task
curl -X POST http://localhost:8080/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Complete DevOps Project",
    "description": "Finish the capstone project",
    "status": "PENDING",
    "priority": "HIGH",
    "dueDate": "2024-12-31T23:59:59"
  }'
```

## 🐛 Troubleshooting

**Port in use:**
- Mac/Linux: `lsof -i :8080` → `kill -9 <PID>`
- Windows: `netstat -ano | findstr :8080` → `taskkill /PID <PID> /F`
- Or change port: `server.port=8081` in `application.properties`

**Build fails:**
- Maven: Clear cache `~/.m2/repository` (Mac/Linux) or `C:\Users\<username>\.m2\repository` (Windows)
- npm: `rm -rf node_modules package-lock.json && npm install`

**Docker:**
- Ensure Docker Desktop is running (Mac/Windows)
- Linux: `sudo systemctl start docker` and `sudo usermod -aG docker $USER` (logout/login)

**Kubernetes:**
- Check connection: `kubectl cluster-info`
- Pods not starting: `kubectl describe pod <pod-name>`
- Image pull errors: Use Minikube's Docker `eval $(minikube docker-env)`

## 📚 Project Structure

```
task-manager/
├── backend/                 # Spring Boot backend
│   ├── src/
│   │   ├── main/java/      # Java source code
│   │   └── test/java/      # Test code
│   ├── pom.xml             # Maven configuration
│   └── sonar-project.properties
├── frontend/                # Angular frontend
│   ├── src/
│   │   ├── app/            # Angular components
│   │   └── assets/         # Static assets
│   ├── package.json        # NPM dependencies
│   └── angular.json        # Angular configuration
├── docker/
│   └── Dockerfile          # Multi-stage Docker build
├── kubernetes/             # Kubernetes manifests
│   ├── deployment.yaml
│   ├── service.yaml
│   ├── configmap.yaml
│   └── ingress.yaml
├── terraform/              # Terraform IaC (optional)
│   └── *.tf               # Infrastructure definitions
├── helm/                   # Helm charts (optional)
│   └── task-manager/      # Helm chart templates
├── .github/
│   └── workflows/
│       └── ci-cd.yml       # CI/CD pipeline
└── README.md               # This file
```

## ☁️ Infrastructure as Code (Terraform)

**Install:**
- **Terraform**: `brew install terraform` (Mac) | Download from terraform.io (Windows) | `curl -fsSL https://apt.releases.hashicorp.com/gpg | sudo apt-key add - && sudo apt-add-repository "deb [arch=amd64] https://apt.releases.hashicorp.com $(lsb_release -cs) main" && sudo apt update && sudo apt install terraform` (Linux)
- **AWS CLI**: `brew install awscli` (Mac) | Download from aws.amazon.com/cli (Windows) | `sudo apt install awscli` (Linux)

**Usage:**
```bash
cd terraform/
aws configure  # Set AWS credentials
terraform init
terraform plan
terraform apply  # Type 'yes' to confirm
terraform destroy  # Cleanup
```

**Resources:** VPC, EC2, S3, EKS, Security Groups, Load Balancers

## 🚧 Future Enhancements

Potential features to add:
- [ ] User authentication and authorization
- [ ] Task categories and tags
- [ ] File attachments
- [ ] Email notifications
- [ ] Task search and filtering
- [ ] Export to PDF/CSV
- [ ] Dark mode
- [ ] Mobile app
- [ ] Real-time collaboration
- [ ] Advanced analytics

## 📄 License

This project is created for educational purposes as part of a DevOps capstone project.

## 👥 Contributing

This is a capstone project, but suggestions and improvements are welcome!

## 🙏 Acknowledgments

- Spring Boot team for the excellent framework
- Angular team for the frontend framework
- All open-source contributors

---

**Built with ❤️ for DevOps Learning**

For questions or issues, please open an issue on GitHub.


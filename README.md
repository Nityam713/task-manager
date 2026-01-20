# Task Manager - Full-Stack DevOps Capstone Project

A comprehensive full-stack Task Manager application built with Spring Boot (Java) and Angular, featuring complete CI/CD pipeline, Docker containerization, Kubernetes deployment, and DevOps best practices.

## 🎯 Project Overview

This project demonstrates end-to-end DevOps practices including:
- **Full-Stack Application**: Spring Boot REST API + Angular Frontend
- **CI/CD Pipeline**: GitHub Actions with automated testing and deployment
- **Containerization**: Multi-stage Docker builds
- **Orchestration**: Kubernetes deployment manifests
- **Code Quality**: SonarQube integration
- **Security**: Container scanning with Trivy
- **Monitoring**: Health checks and metrics
- **Artifact Management**: Docker registry integration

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
- ✅ Kubernetes deployment
- ✅ Health checks and probes
- ✅ Security scanning
- ✅ Automated versioning
- ✅ Release management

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

## 🚀 Quick Start

### Prerequisites

- **Java 17** (JDK)
- **Maven 3.9+**
- **Node.js 20+** and **npm**
- **Docker** (for containerization)
- **Kubernetes** (Minikube or EKS) - Optional for local testing
- **Git**

### Local Development Setup

#### 1. Clone the Repository

```bash
git clone https://github.com/<your-username>/capstone.git
cd capstone
```

#### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Build the project
mvn clean install

# Run the application
mvn spring-boot:run

# Backend will be available at http://localhost:8080
# API Documentation: http://localhost:8080/api/tasks
# H2 Console: http://localhost:8080/h2-console
```

#### 3. Frontend Setup

```bash
# Navigate to frontend directory (in a new terminal)
cd frontend

# Install dependencies
npm install

# Start development server
npm start

# Frontend will be available at http://localhost:4200
```

#### 4. Access the Application

- **Frontend**: http://localhost:4200
- **Backend API**: http://localhost:8080/api/tasks
- **Health Check**: http://localhost:8080/actuator/health
- **H2 Console**: http://localhost:8080/h2-console

## 🐳 Docker Build and Run

### Build Docker Image

```bash
# Build the Docker image
docker build -f docker/Dockerfile -t task-manager:latest .

# Or use docker-compose (if available)
docker-compose build
```

### Run with Docker

```bash
# Run the container
docker run -d -p 8080:8080 --name task-manager task-manager:latest

# Check logs
docker logs -f task-manager

# Stop container
docker stop task-manager
```

### Docker Compose (Optional)

Create `docker-compose.yml`:

```yaml
version: '3.8'
services:
  task-manager:
    build:
      context: .
      dockerfile: docker/Dockerfile
    ports:
      - "8080:8080"
    environment:
      - SPRING_PROFILES_ACTIVE=production
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:8080/actuator/health"]
      interval: 30s
      timeout: 3s
      retries: 3
```

Run with:
```bash
docker-compose up -d
```

## ☸️ Kubernetes Deployment

### Prerequisites

- Kubernetes cluster (Minikube, EKS, or local cluster)
- `kubectl` configured

### Deploy to Kubernetes

```bash
# Apply all Kubernetes manifests
kubectl apply -f kubernetes/

# Check deployment status
kubectl get deployments
kubectl get pods
kubectl get services

# View logs
kubectl logs -f deployment/task-manager

# Access the application
# If using Minikube:
minikube service task-manager-service

# Or port-forward:
kubectl port-forward service/task-manager-service 8080:80
```

### Kubernetes Resources

- **Deployment**: `kubernetes/deployment.yaml` - Manages pods and replicas
- **Service**: `kubernetes/service.yaml` - Exposes the application
- **ConfigMap**: `kubernetes/configmap.yaml` - Configuration
- **Ingress**: `kubernetes/ingress.yaml` - External access (optional)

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

## 🧪 Testing

### Backend Tests

```bash
cd backend

# Run all tests
mvn test

# Run with coverage
mvn test jacoco:report

# View coverage report
open target/site/jacoco/index.html
```

### Frontend Tests

```bash
cd frontend

# Run unit tests
npm test

# Run with coverage
npm run test:coverage

# Run e2e tests (if configured)
npm run e2e
```

## 📊 Code Quality

### SonarQube Integration

1. **Create SonarCloud Account** (free for public repos)
2. **Get Sonar Token**
3. **Add to GitHub Secrets**: `SONAR_TOKEN`
4. **Pipeline will automatically run analysis**

### Manual SonarQube Scan

```bash
cd backend
mvn sonar:sonar \
  -Dsonar.projectKey=task-manager \
  -Dsonar.host.url=https://sonarcloud.io \
  -Dsonar.login=YOUR_TOKEN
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
- **Kubernetes**
- **GitHub Actions**
- **SonarQube**
- **Trivy**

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

### Backend Issues

**Port already in use:**
```bash
# Change port in application.properties
server.port=8081
```

**Database connection error:**
- Check H2 console: http://localhost:8080/h2-console
- JDBC URL: `jdbc:h2:mem:taskdb`

### Frontend Issues

**Cannot connect to backend:**
- Check backend is running on port 8080
- Update `apiUrl` in `task.service.ts` if needed
- Check CORS configuration

**Build errors:**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Docker Issues

**Build fails:**
- Check Docker daemon is running
- Ensure sufficient disk space
- Review Dockerfile syntax

**Container won't start:**
```bash
# Check logs
docker logs task-manager

# Check health
docker inspect task-manager
```

### Kubernetes Issues

**Pods not starting:**
```bash
# Check pod status
kubectl describe pod <pod-name>

# Check logs
kubectl logs <pod-name>

# Check events
kubectl get events
```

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
├── .github/
│   └── workflows/
│       └── ci-cd.yml       # CI/CD pipeline
└── README.md               # This file
```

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


# Quick Setup Guide

## Prerequisites Check

Before starting, ensure you have:

- [ ] Java 17 installed (`java -version`)
- [ ] Maven 3.9+ installed (`mvn -version`)
- [ ] Node.js 20+ installed (`node -v`)
- [ ] npm installed (`npm -v`)
- [ ] Docker installed (optional, `docker -v`)
- [ ] Git installed (`git --version`)

## Step-by-Step Setup

### 1. Verify Prerequisites

```bash
# Check Java
java -version
# Should show: openjdk version "17" or similar

# Check Maven
mvn -version
# Should show: Apache Maven 3.9.x

# Check Node.js
node -v
# Should show: v20.x.x or higher

# Check npm
npm -v
# Should show: 10.x.x or higher
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Build the project (downloads dependencies)
mvn clean install

# Run the application
mvn spring-boot:run

# Wait for: "Started TaskManagerApplication"
# Backend is now running on http://localhost:8080
```

**Test Backend:**
- Open browser: http://localhost:8080/actuator/health
- Should see: `{"status":"UP"}`

### 3. Frontend Setup (New Terminal)

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies (this may take a few minutes)
npm install

# Start development server
npm start

# Wait for: "Application bundle generation complete"
# Frontend is now running on http://localhost:4200
```

**Test Frontend:**
- Open browser: http://localhost:4200
- You should see the Task Manager interface

### 4. Test the Application

1. Open http://localhost:4200 in your browser
2. Click "Add New Task"
3. Fill in the form:
   - Title: "My First Task"
   - Description: "Testing the application"
   - Status: PENDING
   - Priority: MEDIUM
4. Click "Create Task"
5. You should see the task appear in the list!

### 5. Verify API (Optional)

```bash
# Get all tasks
curl http://localhost:8080/api/tasks

# Create a task
curl -X POST http://localhost:8080/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Task",
    "description": "API Test",
    "status": "PENDING",
    "priority": "MEDIUM"
  }'
```

## Common Issues

### Backend won't start

**Port 8080 already in use:**
```bash
# Find process using port 8080
lsof -i :8080
# Kill the process or change port in application.properties
```

**Maven build fails:**
```bash
# Clear Maven cache
rm -rf ~/.m2/repository
# Try again
mvn clean install
```

### Frontend won't start

**npm install fails:**
```bash
# Clear npm cache
npm cache clean --force
# Delete node_modules and try again
rm -rf node_modules package-lock.json
npm install
```

**Port 4200 already in use:**
```bash
# Angular will automatically use next available port
# Or specify: npm start -- --port 4201
```

**Cannot connect to backend:**
- Make sure backend is running on port 8080
- Check browser console for errors
- Verify CORS is enabled (it is by default)

## Next Steps

Once everything is running:

1. ✅ Explore the application features
2. ✅ Read the main README.md for more details
3. ✅ Try building Docker image: `docker build -f docker/Dockerfile -t task-manager .`
4. ✅ Review the CI/CD pipeline in `.github/workflows/ci-cd.yml`
5. ✅ Check out Kubernetes manifests in `kubernetes/`

## Development Tips

### Backend Development

```bash
# Run tests
cd backend
mvn test

# Run with hot reload (if using IDE)
# IntelliJ IDEA: Right-click → Run
# VS Code: Use Spring Boot extension
```

### Frontend Development

```bash
# Run tests
cd frontend
npm test

# Build for production
npm run build:prod
```

### Using Makefile (if available)

```bash
# Build backend
make build-backend

# Build frontend
make build-frontend

# Run tests
make test-backend
make test-frontend

# Build Docker image
make docker-build
```

## Getting Help

- Check the main README.md for detailed documentation
- Review code comments (extensive documentation in code)
- Check GitHub Issues (if project is on GitHub)
- Review Spring Boot docs: https://spring.io/guides
- Review Angular docs: https://angular.io/docs

---

**Happy Coding! 🚀**


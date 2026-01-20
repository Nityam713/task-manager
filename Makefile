# Makefile for Task Manager Project
# Simplifies common development tasks

.PHONY: help build-backend build-frontend test-backend test-frontend docker-build docker-run k8s-deploy k8s-delete clean

help:
	@echo "Task Manager - Development Commands"
	@echo "===================================="
	@echo "make build-backend    - Build backend JAR"
	@echo "make build-frontend   - Build frontend"
	@echo "make test-backend     - Run backend tests"
	@echo "make test-frontend    - Run frontend tests"
	@echo "make docker-build     - Build Docker image"
	@echo "make docker-run       - Run Docker container"
	@echo "make k8s-deploy      - Deploy to Kubernetes"
	@echo "make k8s-delete      - Delete Kubernetes resources"
	@echo "make clean           - Clean build artifacts"

build-backend:
	@echo "Building backend..."
	cd backend && mvn clean package -DskipTests

build-frontend:
	@echo "Building frontend..."
	cd frontend && npm install && npm run build:prod

test-backend:
	@echo "Running backend tests..."
	cd backend && mvn test

test-frontend:
	@echo "Running frontend tests..."
	cd frontend && npm test -- --watch=false

docker-build:
	@echo "Building Docker image..."
	docker build -f docker/Dockerfile -t task-manager:latest .

docker-run:
	@echo "Running Docker container..."
	docker run -d -p 8080:8080 --name task-manager task-manager:latest

k8s-deploy:
	@echo "Deploying to Kubernetes..."
	kubectl apply -f kubernetes/

k8s-delete:
	@echo "Deleting Kubernetes resources..."
	kubectl delete -f kubernetes/

clean:
	@echo "Cleaning build artifacts..."
	cd backend && mvn clean
	cd frontend && rm -rf dist node_modules
	docker rmi task-manager:latest 2>/dev/null || true


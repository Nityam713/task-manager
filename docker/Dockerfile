# Multi-stage Dockerfile for Full-Stack Task Manager Application
# This Dockerfile builds both backend and frontend in a single image

# ============================================
# Stage 1: Build Backend (Java/Spring Boot)
# ============================================
FROM maven:3.9.5-eclipse-temurin-17 AS backend-builder

WORKDIR /app/backend

# Copy Maven configuration files
COPY backend/pom.xml .
COPY backend/.mvn ./.mvn

# Download dependencies (cached layer)
RUN mvn dependency:go-offline -B

# Copy backend source code
COPY backend/src ./src

# Build the application
RUN mvn clean package -DskipTests

# ============================================
# Stage 2: Build Frontend (Angular)
# ============================================
FROM node:20-alpine AS frontend-builder

WORKDIR /app/frontend

# Copy package files
COPY frontend/package*.json ./

# Install dependencies
RUN npm ci

# Copy frontend source code
COPY frontend/ ./

# Build the Angular application
RUN npm run build:prod

# ============================================
# Stage 3: Final Runtime Image
# ============================================
FROM eclipse-temurin:17-jre-alpine

# Install necessary tools
RUN apk add --no-cache curl

# Create app directory
WORKDIR /app

# Copy built JAR from backend stage
COPY --from=backend-builder /app/backend/target/*.jar app.jar

# Copy built frontend from frontend stage
COPY --from=frontend-builder /app/frontend/dist/task-manager/browser ./static

# Expose port
EXPOSE 8080

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=40s --retries=3 \
  CMD curl -f http://localhost:8080/actuator/health || exit 1

# Run the application
ENTRYPOINT ["java", "-jar", "app.jar"]


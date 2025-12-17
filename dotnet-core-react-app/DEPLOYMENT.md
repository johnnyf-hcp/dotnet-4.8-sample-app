# Deployment Guide

This guide covers various deployment strategies for the .NET Core + React application.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Building for Production](#building-for-production)
3. [Deployment Options](#deployment-options)
4. [Azure Deployment](#azure-deployment)
5. [AWS Deployment](#aws-deployment)
6. [Docker Deployment](#docker-deployment)
7. [Traditional Hosting](#traditional-hosting)
8. [Environment Configuration](#environment-configuration)
9. [Security Considerations](#security-considerations)
10. [Monitoring and Logging](#monitoring-and-logging)

## Prerequisites

- Git repository with the application code
- Cloud provider account (Azure, AWS, etc.) or hosting server
- Domain name (optional)
- SSL certificate (recommended for production)

## Building for Production

### Backend

```bash
cd backend/DescopeSampleApp.Api

# Build
dotnet build -c Release

# Publish (creates deployment-ready files)
dotnet publish -c Release -o ./publish

# The publish folder contains all files needed to deploy
ls ./publish
```

**Output:**
- `DescopeSampleApp.Api.dll`
- `appsettings.json`
- `appsettings.Production.json`
- Dependencies and runtime files

### Frontend

```bash
cd frontend

# Install dependencies
npm install

# Build for production
npm run build

# The dist folder contains optimized static files
ls ./dist
```

**Output:**
- `index.html`
- `assets/` (JavaScript, CSS, images)
- Optimized and minified files

## Deployment Options

### Option 1: Separate Hosting (Recommended)

**Architecture:**
```
┌─────────────────┐         ┌──────────────────┐
│  Frontend       │  API    │  Backend         │
│  (Static Host)  │ ──────> │  (App Service)   │
│  CDN/S3/Static  │ Calls   │  .NET Core API   │
└─────────────────┘         └──────────────────┘
```

**Benefits:**
- Independent scaling
- Serve frontend from CDN (faster)
- Lower backend costs
- Better separation of concerns

### Option 2: Backend Serves Frontend

**Architecture:**
```
┌────────────────────────────┐
│  Backend Server            │
│  ├─ .NET Core API          │
│  └─ Static Files (React)   │
└────────────────────────────┘
```

**Benefits:**
- Single deployment
- Simpler infrastructure
- No CORS configuration needed

## Azure Deployment

### Backend: Azure App Service

#### Method 1: Azure CLI

```bash
# Login to Azure
az login

# Create resource group
az group create --name DescopeSampleApp-RG --location eastus

# Create App Service plan
az appservice plan create \
  --name DescopeSampleApp-Plan \
  --resource-group DescopeSampleApp-RG \
  --sku B1 \
  --is-linux

# Create Web App
az webapp create \
  --name descope-sample-api \
  --resource-group DescopeSampleApp-RG \
  --plan DescopeSampleApp-Plan \
  --runtime "DOTNET|8.0"

# Deploy
cd backend/DescopeSampleApp.Api
dotnet publish -c Release -o ./publish
cd ./publish
zip -r ../deploy.zip .
cd ..

az webapp deployment source config-zip \
  --resource-group DescopeSampleApp-RG \
  --name descope-sample-api \
  --src deploy.zip

# Configure app settings
az webapp config appsettings set \
  --resource-group DescopeSampleApp-RG \
  --name descope-sample-api \
  --settings DESCOPE_PROJECT_ID="your_project_id"
```

#### Method 2: Visual Studio

1. Right-click project → Publish
2. Select Azure → Azure App Service (Linux)
3. Create new or select existing App Service
4. Click Publish

#### Method 3: GitHub Actions

Create `.github/workflows/azure-backend.yml`:

```yaml
name: Deploy Backend to Azure

on:
  push:
    branches: [ main ]
    paths:
      - 'backend/**'

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup .NET
      uses: actions/setup-dotnet@v1
      with:
        dotnet-version: '8.0.x'
    
    - name: Build
      run: |
        cd backend/DescopeSampleApp.Api
        dotnet publish -c Release -o ./publish
    
    - name: Deploy to Azure
      uses: azure/webapps-deploy@v2
      with:
        app-name: 'descope-sample-api'
        publish-profile: ${{ secrets.AZURE_WEBAPP_PUBLISH_PROFILE }}
        package: backend/DescopeSampleApp.Api/publish
```

### Frontend: Azure Static Web Apps

#### Method 1: Azure CLI

```bash
# Create Static Web App
az staticwebapp create \
  --name descope-sample-frontend \
  --resource-group DescopeSampleApp-RG \
  --location eastus2

# Deploy
cd frontend
npm run build

az staticwebapp deploy \
  --name descope-sample-frontend \
  --resource-group DescopeSampleApp-RG \
  --source ./dist
```

#### Method 2: GitHub Actions

Azure Static Web Apps auto-generates this workflow:

```yaml
name: Deploy Frontend to Azure Static Web Apps

on:
  push:
    branches: [ main ]
    paths:
      - 'frontend/**'

jobs:
  build_and_deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node
      uses: actions/setup-node@v2
      with:
        node-version: '18'
    
    - name: Install and Build
      run: |
        cd frontend
        npm install
        npm run build
    
    - name: Deploy
      uses: Azure/static-web-apps-deploy@v1
      with:
        azure_static_web_apps_api_token: ${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN }}
        repo_token: ${{ secrets.GITHUB_TOKEN }}
        action: "upload"
        app_location: "frontend"
        output_location: "dist"
```

### Configure Environment

**appsettings.Production.json:**
```json
{
  "Logging": {
    "LogLevel": {
      "Default": "Warning"
    }
  },
  "Descope": {
    "ProjectId": "production_project_id"
  },
  "Cors": {
    "AllowedOrigins": [
      "https://descope-sample-frontend.azurestaticapps.net"
    ]
  }
}
```

**Frontend (.env.production):**
```env
VITE_API_BASE_URL=https://descope-sample-api.azurewebsites.net
VITE_DESCOPE_PROJECT_ID=production_project_id
```

## AWS Deployment

### Backend: Elastic Beanstalk

#### Step 1: Install EB CLI

```bash
pip install awsebcli
```

#### Step 2: Initialize and Deploy

```bash
cd backend/DescopeSampleApp.Api

# Initialize EB application
eb init -p "64bit Amazon Linux 2023 v3.0.0 running .NET 8" --region us-east-1

# Create environment
eb create descope-sample-api-env

# Deploy
dotnet publish -c Release -o ./publish
eb deploy

# Set environment variables
eb setenv DESCOPE_PROJECT_ID=your_project_id
```

### Frontend: S3 + CloudFront

#### Step 1: Create S3 Bucket

```bash
# Create bucket
aws s3 mb s3://descope-sample-frontend

# Configure for static website
aws s3 website s3://descope-sample-frontend \
  --index-document index.html \
  --error-document index.html

# Build and upload
cd frontend
npm run build
aws s3 sync ./dist s3://descope-sample-frontend --delete

# Make public (use bucket policy)
```

**Bucket Policy:**
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::descope-sample-frontend/*"
    }
  ]
}
```

#### Step 2: CloudFront Distribution

```bash
aws cloudfront create-distribution \
  --origin-domain-name descope-sample-frontend.s3.amazonaws.com \
  --default-root-object index.html
```

## Docker Deployment

### Backend Dockerfile

Create `backend/DescopeSampleApp.Api/Dockerfile`:

```dockerfile
# Build stage
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY ["DescopeSampleApp.Api.csproj", "./"]
RUN dotnet restore
COPY . .
RUN dotnet publish -c Release -o /app/publish

# Runtime stage
FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app
COPY --from=build /app/publish .
EXPOSE 80
EXPOSE 443
ENTRYPOINT ["dotnet", "DescopeSampleApp.Api.dll"]
```

**Build and Run:**
```bash
cd backend/DescopeSampleApp.Api

# Build image
docker build -t descope-sample-api:latest .

# Run container
docker run -d \
  -p 5000:80 \
  -e DESCOPE_PROJECT_ID=your_project_id \
  --name descope-api \
  descope-sample-api:latest
```

### Frontend Dockerfile

Create `frontend/Dockerfile`:

```dockerfile
# Build stage
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**nginx.conf:**
```nginx
server {
    listen 80;
    server_name _;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://backend:80;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

### Docker Compose

Create `docker-compose.yml`:

```yaml
version: '3.8'

services:
  backend:
    build:
      context: ./backend/DescopeSampleApp.Api
      dockerfile: Dockerfile
    ports:
      - "5000:80"
    environment:
      - ASPNETCORE_ENVIRONMENT=Production
      - DESCOPE_PROJECT_ID=${DESCOPE_PROJECT_ID}
    networks:
      - app-network

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    ports:
      - "3000:80"
    depends_on:
      - backend
    networks:
      - app-network

networks:
  app-network:
    driver: bridge
```

**Deploy:**
```bash
# Set environment variables
export DESCOPE_PROJECT_ID=your_project_id

# Build and start
docker-compose up -d

# View logs
docker-compose logs -f

# Stop
docker-compose down
```

### Kubernetes Deployment

**backend-deployment.yaml:**
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: descope-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: descope-api
  template:
    metadata:
      labels:
        app: descope-api
    spec:
      containers:
      - name: api
        image: descope-sample-api:latest
        ports:
        - containerPort: 80
        env:
        - name: DESCOPE_PROJECT_ID
          valueFrom:
            secretKeyRef:
              name: descope-secrets
              key: project-id
---
apiVersion: v1
kind: Service
metadata:
  name: descope-api-service
spec:
  selector:
    app: descope-api
  ports:
  - port: 80
    targetPort: 80
  type: LoadBalancer
```

## Traditional Hosting (IIS)

### Backend on IIS

1. **Install .NET Core Hosting Bundle** on server
2. **Publish application:**
   ```bash
   dotnet publish -c Release -o ./publish
   ```
3. **Copy to server**
4. **Create IIS Site:**
   - Application Pool: No Managed Code
   - Physical Path: Point to publish folder
5. **Configure appsettings.json**
6. **Restart IIS**

### Frontend on IIS

1. **Build React app:**
   ```bash
   npm run build
   ```
2. **Copy dist/ folder to server**
3. **Create IIS Site**
4. **Add web.config** for URL rewriting:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<configuration>
  <system.webServer>
    <rewrite>
      <rules>
        <rule name="React Routes" stopProcessing="true">
          <match url=".*" />
          <conditions logicalGrouping="MatchAll">
            <add input="{REQUEST_FILENAME}" matchType="IsFile" negate="true" />
            <add input="{REQUEST_FILENAME}" matchType="IsDirectory" negate="true" />
          </conditions>
          <action type="Rewrite" url="/" />
        </rule>
      </rules>
    </rewrite>
  </system.webServer>
</configuration>
```

## Environment Configuration

### Backend Environment Variables

```bash
# Development
export ASPNETCORE_ENVIRONMENT=Development
export DESCOPE_PROJECT_ID=dev_project_id

# Production
export ASPNETCORE_ENVIRONMENT=Production
export DESCOPE_PROJECT_ID=prod_project_id
```

### Frontend Environment Files

**.env.development:**
```env
VITE_API_BASE_URL=http://localhost:5000
VITE_DESCOPE_PROJECT_ID=dev_project_id
```

**.env.production:**
```env
VITE_API_BASE_URL=https://api.yourdomain.com
VITE_DESCOPE_PROJECT_ID=prod_project_id
```

## Security Considerations

### SSL/TLS

**Backend:**
- Use Let's Encrypt for free SSL
- Configure HTTPS redirection in `Program.cs`
- Use HSTS headers

```csharp
app.UseHttpsRedirection();
app.UseHsts();
```

**Frontend:**
- Always serve via HTTPS
- Use SSL on CDN/static host

### Security Headers

Add to backend `Program.cs`:

```csharp
app.Use(async (context, next) =>
{
    context.Response.Headers.Add("X-Content-Type-Options", "nosniff");
    context.Response.Headers.Add("X-Frame-Options", "DENY");
    context.Response.Headers.Add("X-XSS-Protection", "1; mode=block");
    context.Response.Headers.Add("Referrer-Policy", "no-referrer");
    await next();
});
```

### Secrets Management

**Azure:**
- Use Azure Key Vault
- Configure managed identity

**AWS:**
- Use AWS Secrets Manager
- Use IAM roles

**Docker:**
- Use Docker secrets
- Environment variables

### CORS Configuration

Update `appsettings.Production.json`:
```json
{
  "Cors": {
    "AllowedOrigins": [
      "https://yourdomain.com",
      "https://www.yourdomain.com"
    ]
  }
}
```

## Monitoring and Logging

### Application Insights (Azure)

```bash
# Add package
dotnet add package Microsoft.ApplicationInsights.AspNetCore

# Configure in Program.cs
builder.Services.AddApplicationInsightsTelemetry();
```

### AWS CloudWatch

Configure in `appsettings.json`:
```json
{
  "AWS.Logging": {
    "Region": "us-east-1",
    "LogGroup": "descope-sample-api"
  }
}
```

### Custom Logging

```csharp
// Program.cs
builder.Logging.AddConsole();
builder.Logging.AddDebug();
builder.Logging.AddEventSourceLogger();
```

## Health Checks

Add health check endpoint:

```csharp
// Program.cs
builder.Services.AddHealthChecks();
app.MapHealthChecks("/health");
```

Test:
```bash
curl https://your-api.com/health
```

## Deployment Checklist

- [ ] Build backend in Release mode
- [ ] Build frontend in production mode
- [ ] Update configuration files for production
- [ ] Set environment variables
- [ ] Configure CORS with production URLs
- [ ] Enable HTTPS
- [ ] Configure security headers
- [ ] Set up monitoring/logging
- [ ] Configure health checks
- [ ] Test all endpoints
- [ ] Test authentication flow
- [ ] Verify API responses
- [ ] Check frontend routing
- [ ] Load test (optional)
- [ ] Set up backups
- [ ] Document deployment process
- [ ] Train operations team

## Rollback Strategy

### Quick Rollback

**Azure:**
```bash
az webapp deployment slot swap \
  --resource-group DescopeSampleApp-RG \
  --name descope-sample-api \
  --slot staging \
  --target-slot production
```

**Docker:**
```bash
# Tag current version
docker tag descope-sample-api:latest descope-sample-api:v1.0.1

# Roll back
docker-compose down
docker-compose up -d descope-sample-api:v1.0.0
```

## Support

For deployment issues:
- Check application logs
- Verify environment variables
- Test connectivity between frontend and backend
- Verify SSL certificates
- Check CORS configuration
- Review security group/firewall rules

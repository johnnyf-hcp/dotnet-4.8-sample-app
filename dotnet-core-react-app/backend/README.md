# Descope Sample App - Backend API

.NET Core 8.0 Web API for the Descope Sample Application.

## Overview

This is the backend API server that provides RESTful endpoints for the React frontend. It handles authentication token validation using Descope's JWT tokens and JWKS endpoint.

## Features

- RESTful API endpoints
- JWT token validation with Descope
- CORS support for React frontend
- Swagger/OpenAPI documentation
- Dependency injection
- Structured logging

## Project Structure

```
DescopeSampleApp.Api/
├── Controllers/
│   ├── HomeController.cs          # Home endpoint
│   └── SampleController.cs        # Protected sample endpoint
├── Services/
│   └── TokenValidator.cs          # JWT validation service
├── Models/                        # (Reserved for data models)
├── Properties/
│   └── launchSettings.json        # Launch configuration
├── Program.cs                     # Application startup
├── appsettings.json              # Configuration
├── appsettings.Development.json  # Development configuration
└── DescopeSampleApp.Api.csproj   # Project file
```

## Prerequisites

- .NET Core SDK 8.0 or later

## Getting Started

### Installation

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Restore NuGet packages:
   ```bash
   dotnet restore
   ```

### Configuration

Edit `appsettings.json` to configure:

```json
{
  "Descope": {
    "ProjectId": "YOUR_DESCOPE_PROJECT_ID"
  },
  "Cors": {
    "AllowedOrigins": [
      "http://localhost:3000"
    ]
  }
}
```

You can also set the Descope Project ID via environment variable:
```bash
export DESCOPE_PROJECT_ID=your_project_id
```

### Running the Application

#### Development Mode
```bash
cd DescopeSampleApp.Api
dotnet run
```

The API will be available at:
- HTTP: `http://localhost:5000`
- HTTPS: `https://localhost:5001`

#### With Watch Mode (Auto-reload)
```bash
dotnet watch run
```

### Testing the API

Once running, you can access:
- Swagger UI: `http://localhost:5000/swagger`
- Health endpoint: `http://localhost:5000/api/home`

## API Endpoints

### GET /api/home

Returns home page information.

**Response:**
```json
{
  "title": "Home Page",
  "message": "Click on the Authenticated Page in the NavBar...",
  "timestamp": "2024-01-01T00:00:00Z"
}
```

**Status Codes:**
- 200: Success

### GET /api/sample

Protected endpoint that requires authentication.

**Headers:**
```
Authorization: Bearer <JWT_TOKEN>
```

**Response:**
```json
{
  "message": "This is a sample API endpoint.",
  "timestamp": "2024-01-01T00:00:00Z"
}
```

**Status Codes:**
- 200: Success
- 401: Unauthorized (missing or invalid token)
- 500: Internal server error

## Authentication

The API uses Descope JWT tokens for authentication. The `TokenValidator` service:

1. Extracts the Bearer token from the Authorization header
2. Fetches the JWKS (JSON Web Key Set) from Descope
3. Validates the token signature using the public keys
4. Verifies token expiration

### Token Validation Flow

```
Client Request → Authorization Header → TokenValidator
                                              ↓
                                    Fetch JWKS from Descope
                                              ↓
                                    Validate Token Signature
                                              ↓
                                    Check Expiration
                                              ↓
                                    Success/Failure
```

## Development

### Building

```bash
dotnet build
```

### Running Tests

```bash
dotnet test
```

### Publishing

```bash
dotnet publish -c Release -o ./publish
```

## Dependencies

- **Microsoft.AspNetCore.OpenApi**: OpenAPI support
- **Swashbuckle.AspNetCore**: Swagger UI
- **jose-jwt**: JWT decoding and validation
- **Newtonsoft.Json**: JSON serialization

## Environment Variables

- `ASPNETCORE_ENVIRONMENT`: Set to `Development`, `Staging`, or `Production`
- `DESCOPE_PROJECT_ID`: Override Descope project ID from appsettings.json

## CORS Configuration

The API is configured to accept requests from the React frontend. Update the `Cors:AllowedOrigins` section in `appsettings.json` to add additional origins.

## Logging

Logging is configured in `appsettings.json`:

```json
{
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  }
}
```

Logs include:
- HTTP requests
- Token validation results
- Errors and warnings

## Troubleshooting

### CORS Errors
- Ensure the frontend URL is listed in `Cors:AllowedOrigins`
- Check that the frontend is running on the expected port

### Token Validation Failures
- Verify the Descope Project ID is correct
- Check that the token hasn't expired
- Ensure the token is passed in the Authorization header with "Bearer " prefix

### Port Already in Use
Edit `Properties/launchSettings.json` to change the port:
```json
"applicationUrl": "http://localhost:5000;https://localhost:5001"
```

## Migration Notes

This backend replaces the following components from the .NET Framework 4.8 version:

- **Web.config** → `appsettings.json`
- **Global.asax** → `Program.cs`
- **System.Web.Http.ApiController** → `Microsoft.AspNetCore.Mvc.ControllerBase`
- **IHttpActionResult** → `IActionResult`
- **Web API routing** → ASP.NET Core routing with attributes

Key improvements:
- Built-in dependency injection
- Simplified configuration
- Better performance
- Modern async/await patterns throughout
- Cross-platform support

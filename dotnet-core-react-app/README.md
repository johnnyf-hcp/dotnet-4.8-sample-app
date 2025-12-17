# Descope Sample App - .NET Core + React

This is a modernized version of the .NET Framework 4.8 sample application, migrated to .NET Core with a React frontend.

## Architecture

The application has been restructured into two separate projects:

- **Backend**: .NET Core 8.0 Web API (RESTful API)
- **Frontend**: React 18 SPA with Vite

## Features

- **Authentication**: Integrated with Descope for secure authentication
- **API Endpoints**:
  - `/api/home` - Returns home page information
  - `/api/sample` - Protected endpoint that requires JWT authentication
- **Modern Frontend**: React-based SPA with routing and component architecture
- **Token Validation**: JWT token validation using Descope's JWKS endpoint

## Project Structure

```
dotnet-core-react-app/
├── backend/                          # .NET Core Web API
│   ├── DescopeSampleApp.Api/
│   │   ├── Controllers/              # API Controllers
│   │   │   ├── HomeController.cs
│   │   │   └── SampleController.cs
│   │   ├── Services/                 # Business logic services
│   │   │   └── TokenValidator.cs
│   │   ├── Models/                   # Data models
│   │   ├── Program.cs               # Application entry point
│   │   ├── appsettings.json         # Configuration
│   │   └── DescopeSampleApp.Api.csproj
│   └── DescopeSampleApp.sln
├── frontend/                         # React SPA
│   ├── src/
│   │   ├── components/               # Reusable components
│   │   │   └── Layout.jsx
│   │   ├── pages/                    # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   └── AuthenticatedPage.jsx
│   │   ├── services/                 # API and service clients
│   │   │   └── descopeService.js
│   │   ├── App.jsx                   # Main app component
│   │   └── main.jsx                  # Application entry point
│   ├── public/
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Migration Summary

### From .NET Framework 4.8 to .NET Core 8.0

1. **Project Structure**:
   - Converted from classic `.csproj` format to SDK-style format
   - Replaced `Web.config` with `appsettings.json`
   - Migrated Global.asax startup to `Program.cs`

2. **Controllers**:
   - `HomeController`: Converted from MVC Controller to API Controller returning JSON
   - `SampleController`: Updated to use .NET Core's dependency injection and middleware

3. **Authentication**:
   - Preserved Descope integration
   - Updated `TokenValidator` to use modern async patterns and dependency injection

4. **Configuration**:
   - Moved configuration from Web.config to appsettings.json
   - Added CORS configuration for React frontend
   - Environment-based configuration support

### From ASP.NET WebForms/MVC to React

1. **Login Page** (`Login.aspx` → `Login.jsx`):
   - Converted to React component
   - Preserved Descope web component integration
   - Added React Router navigation on successful login

2. **Authenticated Page** (`AuthenticatedPage.aspx` → `AuthenticatedPage.jsx`):
   - Converted to React component
   - Implemented client-side authentication check
   - Preserved API testing functionality

3. **Home Page** (MVC View → `Home.jsx`):
   - Converted Razor view to React component
   - Preserved layout and content

4. **Layout** (`_Layout.cshtml` → `Layout.jsx`):
   - Converted Razor layout to React component
   - Implemented navigation using React Router
   - Preserved Bootstrap-style navbar

## Prerequisites

- **.NET Core SDK 8.0** or later
- **Node.js 18** or later
- **npm** or **yarn**

## Getting Started

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Restore dependencies:
   ```bash
   dotnet restore
   ```

3. Configure Descope Project ID (if different):
   - Edit `appsettings.json`
   - Update the `Descope:ProjectId` value

4. Run the backend:
   ```bash
   cd DescopeSampleApp.Api
   dotnet run
   ```

   The API will be available at `http://localhost:5000` (or `https://localhost:5001`)

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure the Descope Project ID (if different):
   - Edit `src/pages/Login.jsx` and update the `project-id` prop
   - Edit `src/services/descopeService.js` and update the `projectId`

4. Run the development server:
   ```bash
   npm run dev
   ```

   The frontend will be available at `http://localhost:3000`

## Configuration

### Backend Configuration (`appsettings.json`)

```json
{
  "Descope": {
    "ProjectId": "YOUR_DESCOPE_PROJECT_ID"
  },
  "Cors": {
    "AllowedOrigins": [
      "http://localhost:3000",
      "http://localhost:5173"
    ]
  }
}
```

### Frontend Configuration

Update the Descope Project ID in:
- `src/pages/Login.jsx` (line 36)
- `src/services/descopeService.js` (line 5)

## API Endpoints

### GET /api/home
Returns home page information.

**Response:**
```json
{
  "title": "Home Page",
  "message": "Click on the Authenticated Page...",
  "timestamp": "2024-01-01T00:00:00Z"
}
```

### GET /api/sample
Protected endpoint requiring JWT authentication.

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

## Development

### Building for Production

#### Backend
```bash
cd backend/DescopeSampleApp.Api
dotnet publish -c Release -o ./publish
```

#### Frontend
```bash
cd frontend
npm run build
```

The built files will be in the `dist` directory.

## Technology Stack

### Backend
- .NET Core 8.0
- ASP.NET Core Web API
- jose-jwt for JWT validation
- Newtonsoft.Json
- Swagger/OpenAPI

### Frontend
- React 18
- React Router 6
- Vite (build tool)
- Descope Web Component & SDK
- Modern ES6+ JavaScript

## Key Differences from Original

1. **Separation of Concerns**: Backend and frontend are now separate applications
2. **Modern Stack**: Updated to latest .NET and React versions
3. **RESTful API**: All backend endpoints return JSON
4. **SPA Architecture**: Single-page application with client-side routing
5. **Improved Configuration**: Environment-based configuration with appsettings.json
6. **Better Development Experience**: Hot reload for both frontend and backend

## License

See the original repository for license information.

## Support

For Descope-related questions, visit [Descope Documentation](https://docs.descope.com/)

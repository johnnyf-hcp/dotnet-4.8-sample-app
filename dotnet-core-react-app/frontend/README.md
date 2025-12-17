# Descope Sample App - Frontend

React 18 SPA for the Descope Sample Application.

## Overview

This is the frontend application built with React, providing a modern single-page application experience with Descope authentication integration.

## Features

- Modern React 18 with Hooks
- React Router for client-side routing
- Descope Web Component integration
- JWT token management
- Protected routes
- Responsive design
- Vite for fast development and building

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Layout.jsx             # Main layout with navigation
│   │   └── Layout.css
│   ├── pages/
│   │   ├── Home.jsx              # Home page
│   │   ├── Login.jsx             # Login page with Descope
│   │   ├── Login.css
│   │   ├── AuthenticatedPage.jsx # Protected page
│   ├── services/
│   │   └── descopeService.js     # Descope SDK initialization
│   ├── App.jsx                   # Main app component with routing
│   ├── App.css
│   ├── main.jsx                  # Application entry point
│   └── index.css
├── public/
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Prerequisites

- Node.js 18 or later
- npm or yarn

## Getting Started

### Installation

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Configuration

Update the Descope Project ID in the following files:

**src/pages/Login.jsx** (line 36):
```jsx
<descope-wc
  project-id="YOUR_DESCOPE_PROJECT_ID"
  flow-id="sign-up-or-in"
></descope-wc>
```

**src/services/descopeService.js**:
```javascript
export const sdk = window.Descope({ 
  projectId: 'YOUR_DESCOPE_PROJECT_ID', 
  persistTokens: true, 
  autoRefresh: true 
})
```

### Running the Application

#### Development Mode
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

#### Build for Production
```bash
npm run build
```

Built files will be in the `dist/` directory.

#### Preview Production Build
```bash
npm run preview
```

## Pages and Routes

### Home Page (`/`)
- Landing page with application information
- Public access
- Links to authenticated page

### Login Page (`/login`)
- Descope authentication component
- Redirects to home on successful login
- Public access

### Authenticated Page (`/authenticated`)
- Protected page requiring authentication
- Tests the Sample API endpoint
- Displays API response
- Redirects to login if not authenticated

## Components

### Layout
Main application layout component featuring:
- Navigation bar with links
- Footer
- Container for page content
- Consistent styling across pages

### Descope Integration
The app uses Descope for authentication:
- `@descope/web-component`: Web component for login UI
- `@descope/web-js-sdk`: JavaScript SDK for token management

## Authentication Flow

1. **Login**:
   - User navigates to `/login`
   - Descope web component loads
   - User authenticates with Descope
   - On success, user is redirected to home

2. **Token Management**:
   - SDK automatically stores tokens in localStorage
   - Tokens are auto-refreshed before expiration
   - Token expiration is checked before API calls

3. **Protected Pages**:
   - Check for valid token on mount
   - Redirect to login if token is missing or expired
   - Include token in API requests

## API Integration

The frontend communicates with the backend API:

```javascript
const response = await fetch('/api/sample', {
  headers: {
    'Authorization': `Bearer ${sessionToken}`
  }
})
```

API calls are proxied through Vite to avoid CORS issues in development:
```javascript
// vite.config.js
server: {
  proxy: {
    '/api': 'http://localhost:5000'
  }
}
```

## Styling

The application uses custom CSS with:
- CSS variables for theming
- Flexbox for layouts
- Responsive design principles
- Bootstrap-inspired navbar styles

## Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run preview`: Preview production build

## Development

### Adding New Pages

1. Create component in `src/pages/`
2. Import in `App.jsx`
3. Add route:
   ```jsx
   <Route path="/new-page" element={<NewPage />} />
   ```
4. Add navigation link in `Layout.jsx`

### Protected Routes

To protect a route, add authentication check in the component:

```jsx
useEffect(() => {
  const sessionToken = sdk.getSessionToken()
  if (!sessionToken || sdk.isJwtExpired(sessionToken)) {
    navigate('/login')
  }
}, [navigate])
```

### Making API Calls

```jsx
import { sdk } from '../services/descopeService'

const token = sdk.getSessionToken()
const response = await fetch('/api/endpoint', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
})
```

## Dependencies

### Production Dependencies
- `react`: UI library
- `react-dom`: React DOM renderer
- `react-router-dom`: Client-side routing
- `@descope/web-component`: Descope authentication UI
- `@descope/web-js-sdk`: Descope SDK

### Development Dependencies
- `vite`: Build tool and dev server
- `@vitejs/plugin-react`: Vite plugin for React
- `@types/react`: TypeScript types for React
- `@types/react-dom`: TypeScript types for React DOM

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Migration Notes

This frontend replaces the following from the original .NET Framework 4.8 version:

### WebForms → React Components
- **Login.aspx** → `Login.jsx`
- **AuthenticatedPage.aspx** → `AuthenticatedPage.jsx`

### MVC Views → React Components
- **Views/Home/Index.cshtml** → `Home.jsx`
- **Views/Shared/_Layout.cshtml** → `Layout.jsx`

Key improvements:
- Component-based architecture
- Client-side routing (no page reloads)
- Modern JavaScript (ES6+)
- Better state management
- Improved developer experience with Vite
- Hot module replacement (HMR)

## Troubleshooting

### Descope Component Not Loading
- Check that `@descope/web-component` is installed
- Verify the project ID is correct
- Check browser console for errors

### API Calls Failing
- Ensure backend is running on `http://localhost:5000`
- Check that CORS is properly configured on backend
- Verify token is being sent in Authorization header

### Routing Issues
- Clear browser cache
- Check that React Router is properly configured
- Ensure all routes are defined in `App.jsx`

### Build Errors
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Clear Vite cache: `rm -rf node_modules/.vite`

## Performance

The app uses Vite which provides:
- Instant server start
- Lightning fast HMR
- Optimized builds with code splitting
- Tree shaking for smaller bundles

## Security Considerations

- Tokens are stored in localStorage (configurable in Descope SDK)
- HTTPS should be used in production
- API endpoints validate tokens on the server side
- No sensitive data is stored in client-side code

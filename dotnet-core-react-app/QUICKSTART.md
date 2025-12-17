# Quick Start Guide

Get the application running in 5 minutes!

## Prerequisites

- **.NET SDK 8.0+**: [Download here](https://dotnet.microsoft.com/download)
- **Node.js 18+**: [Download here](https://nodejs.org/)

Verify installation:
```bash
dotnet --version
node --version
npm --version
```

## Step 1: Clone and Navigate

```bash
cd /path/to/dotnet-core-react-app
```

## Step 2: Start the Backend

Open a terminal window:

```bash
cd backend/DescopeSampleApp.Api
dotnet restore
dotnet run
```

✅ Backend running at: `http://localhost:5000`

## Step 3: Start the Frontend

Open a **new** terminal window:

```bash
cd frontend
npm install
npm run dev
```

✅ Frontend running at: `http://localhost:3000`

## Step 4: Open the Application

Open your browser and navigate to:
```
http://localhost:3000
```

## Step 5: Test the Application

1. **Home Page**: You should see the landing page
2. **Navigate**: Click "Authenticated Page" in the navbar
3. **Login**: You'll be redirected to the login page
4. **Authenticate**: Use the Descope login component
5. **Test API**: After login, click "Click here to test Sample API"
6. **View Response**: You should see the API response displayed

## What's Running

| Service | URL | Purpose |
|---------|-----|---------|
| Frontend | http://localhost:3000 | React SPA |
| Backend API | http://localhost:5000 | .NET Core API |
| Swagger UI | http://localhost:5000/swagger | API Documentation |

## Common Issues

### Backend won't start
```bash
# Check if port 5000 is in use
lsof -i :5000

# Kill the process
kill -9 <PID>
```

### Frontend won't start
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### CORS errors
Make sure both frontend and backend are running on the correct ports:
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5000`

### Can't login
1. Check that the Descope Project ID is correct
2. Verify your Descope project is active
3. Check browser console for errors

## Next Steps

- Read [README.md](./README.md) for detailed documentation
- Check [MIGRATION_GUIDE.md](./MIGRATION_GUIDE.md) for migration details
- Review [backend/README.md](./backend/README.md) for API documentation
- Review [frontend/README.md](./frontend/README.md) for frontend details

## Development Tips

### Watch mode for backend
```bash
cd backend/DescopeSampleApp.Api
dotnet watch run
```
Changes to C# files will auto-reload!

### Production build
```bash
# Backend
cd backend/DescopeSampleApp.Api
dotnet publish -c Release

# Frontend
cd frontend
npm run build
```

### Testing API directly
```bash
# Get home endpoint (no auth required)
curl http://localhost:5000/api/home

# Get sample endpoint (requires auth token)
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:5000/api/sample
```

### View API documentation
Open `http://localhost:5000/swagger` in your browser

## Project Structure at a Glance

```
dotnet-core-react-app/
├── backend/
│   └── DescopeSampleApp.Api/
│       ├── Controllers/       # API endpoints
│       ├── Services/          # Business logic
│       ├── Program.cs         # App startup
│       └── appsettings.json   # Configuration
├── frontend/
│   ├── src/
│   │   ├── components/        # Reusable components
│   │   ├── pages/            # Page components
│   │   └── services/         # API clients
│   └── package.json
└── README.md
```

## Troubleshooting

### Everything is running but login doesn't work

1. **Check Descope Project ID**: 
   - Frontend: `src/pages/Login.jsx` and `src/services/descopeService.js`
   - Backend: `appsettings.json`

2. **Check browser console**: Look for JavaScript errors

3. **Check backend logs**: Look for token validation errors

4. **Verify Descope project**: Login to Descope console and verify project is active

### API calls fail with 401

1. Token might be expired - try logging in again
2. Token might not be sent - check browser Network tab
3. Backend might have wrong Project ID - check `appsettings.json`

### Changes not reflecting

**Backend:**
- Stop and restart: `Ctrl+C`, then `dotnet run`
- Or use watch mode: `dotnet watch run`

**Frontend:**
- Vite should auto-reload (HMR)
- If not, refresh browser with `Ctrl+Shift+R`
- Or restart: `Ctrl+C`, then `npm run dev`

## Support

For issues specific to:
- **Descope**: [Descope Support](https://docs.descope.com/)
- **.NET Core**: [Microsoft Docs](https://docs.microsoft.com/aspnet/core/)
- **React**: [React Docs](https://react.dev/)

## Success! 🎉

If you can see the home page and successfully login, you're all set!

Now you can:
- Modify the code
- Add new features
- Deploy to production
- Build something awesome!

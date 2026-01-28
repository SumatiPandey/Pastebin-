# Quick Setup Guide

Follow these steps to get your Pastebin Lite application running locally.

## Prerequisites

- Node.js 16+ (download from nodejs.org)
- MongoDB (either local or MongoDB Atlas account)
- Code editor (VS Code recommended)

## Step 1: Install Dependencies

Open terminal in the project root and run:

```bash
npm run install:all
```

This installs dependencies for both backend and frontend.

## Step 2: Configure MongoDB

### Option A: Local MongoDB

```bash
# Install MongoDB Community Edition
# On Windows: https://docs.mongodb.com/manual/tutorial/install-mongodb-on-windows/
# On Mac: brew install mongodb-community
# On Linux: https://docs.mongodb.com/manual/administration/install-on-linux/

# Start MongoDB
mongod
```

### Option B: MongoDB Atlas (Cloud)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster
4. Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/pastebin?retryWrites=true&w=majority`

## Step 3: Configure Backend

```bash
cd backend

# Create .env file
cp .env.example .env

# Edit .env with your MongoDB connection
# If local: MONGODB_URI=mongodb://localhost:27017/pastebin
# If Atlas: MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/pastebin
```

## Step 4: Configure Frontend

```bash
cd ../frontend

# Create .env.local file
cp .env.example .env.local

# If backend is on different server, update NEXT_PUBLIC_API_URL
```

## Step 5: Run the Application

### Option A: Run Both Together

```bash
cd ..
npm run dev
```

This opens:

- Frontend: http://localhost:3000
- Backend: http://localhost:3001

### Option B: Run Separately

Terminal 1 (Backend):

```bash
cd backend
npm run dev
```

Terminal 2 (Frontend):

```bash
cd frontend
npm run dev
```

## Step 6: Test the Application

1. Open http://localhost:3000 in your browser
2. Create a paste:
   - Enter some text
   - Optionally set TTL (e.g., 3600 for 1 hour)
   - Optionally set max views (e.g., 5)
3. Click "Create Paste"
4. Copy the shareable URL
5. Share or visit the link to view your paste

## Testing with curl

```bash
# Health check
curl http://localhost:3001/api/healthz

# Create paste
curl -X POST http://localhost:3001/api/pastes \
  -H "Content-Type: application/json" \
  -d '{
    "content": "Hello World!",
    "ttl_seconds": 3600,
    "max_views": 5
  }'

# Fetch paste
curl http://localhost:3001/api/pastes/YOUR_PASTE_ID
```

## Common Issues

### MongoDB Connection Error

```
Error: MongoError: connect ECONNREFUSED
```

**Fix**: Start MongoDB or check connection string in .env

### Port Already in Use

```
Error: listen EADDRINUSE: address already in use :::3001
```

**Fix**: Change PORT in .env or kill the process using that port

### CORS Error

```
Access to XMLHttpRequest blocked by CORS policy
```

**Fix**: Ensure NEXT_PUBLIC_API_URL in frontend matches backend URL

### Cannot Find Module

```
Cannot find module 'express'
```

**Fix**: Run `npm install` in the specific directory (backend or frontend)

## Project Structure

```
pastebin-lite/
├── backend/
│   ├── models/Paste.js       (Database schema)
│   ├── routes/api.js          (API endpoints)
│   ├── routes/pages.js        (HTML endpoints)
│   ├── server.js              (Express entry point)
│   └── package.json
├── frontend/
│   ├── pages/
│   │   ├── index.js           (Create paste page)
│   │   └── p/[id].js          (View paste page)
│   └── package.json
├── README.md                   (Main documentation)
└── package.json
```

## Environment Variables Reference

### Backend (.env)

```
MONGODB_URI=mongodb://localhost:27017/pastebin
PORT=3001
NODE_ENV=development
APP_URL=http://localhost:3000
TEST_MODE=0
```

### Frontend (.env.local)

```
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## Next Steps

1. Read the main [README.md](./README.md) for full documentation
2. Check [backend/README.md](./backend/README.md) for API details
3. Check [frontend/README.md](./frontend/README.md) for UI details
4. Explore the code and make customizations
5. Deploy to Vercel when ready

## Need Help?

- Check error messages carefully - they usually indicate the problem
- Verify all environment variables are set correctly
- Ensure MongoDB is running and accessible
- Check that both servers are running on correct ports
- Review logs in terminal for detailed error information

Happy coding! 🚀

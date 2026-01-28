# Deployment Guide

This guide covers deploying your Pastebin Lite application to various platforms.

## Prerequisites

- Code pushed to GitHub
- GitHub account
- Vercel account (recommended) or alternative hosting

## Option 1: Vercel (Recommended)

### Backend Deployment

1. **Using MongoDB Atlas**
   - Sign up at https://www.mongodb.com/cloud/atlas
   - Create a free cluster
   - Get connection string
   - Keep it secure (add to Vercel later)

2. **Deploy to Vercel**
   - Go to https://vercel.com/new
   - Import your GitHub repository
   - Choose "Next.js" (even though backend is Node, we'll configure it)
   - Or manually deploy backend to Vercel Functions

3. **Option A: Deploy backend as separate project**

   ```bash
   cd backend
   vercel
   ```

   - Follow prompts
   - Set MONGODB_URI environment variable in Vercel dashboard

4. **Option B: Use Railway/Render for backend**
   - Sign up at https://railway.app or https://render.com
   - Connect GitHub repo
   - Select "Node.js"
   - Add MONGODB_URI environment variable
   - Deploy

### Frontend Deployment

1. Go to https://vercel.com/new
2. Import GitHub repository
3. Root directory: `frontend`
4. Environment variables:
   ```
   NEXT_PUBLIC_API_URL=https://your-backend-url.com
   ```
5. Click "Deploy"

## Option 2: Railway.app (Full Stack)

Railway makes it easy to deploy both backend and frontend together.

### Steps

1. Sign up at https://railway.app
2. Create new project
3. Connect GitHub
4. Add services:
   - **Backend (Node.js)**
     - Repository: your-repo
     - Root directory: backend
     - Environment variables:
       ```
       MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/pastebin
       PORT=3001
       APP_URL=https://your-app.railway.app
       ```
   - **Frontend (Next.js)**
     - Repository: your-repo
     - Root directory: frontend
     - Environment variables:
       ```
       NEXT_PUBLIC_API_URL=https://your-backend.railway.app
       ```
   - **MongoDB** (optional if using Atlas)
     - Add MongoDB from Railway's plugin marketplace

5. Deploy

## Option 3: AWS, Google Cloud, or Azure

All three major cloud providers support both Node.js backend and Next.js frontend hosting.

### AWS

- Backend: Elastic Beanstalk or EC2
- Frontend: S3 + CloudFront
- Database: MongoDB Atlas or AWS RDS

### Google Cloud

- Backend: Cloud Run or App Engine
- Frontend: Cloud Storage + CDN
- Database: MongoDB Atlas

### Azure

- Backend: App Service
- Frontend: Static Web Apps
- Database: MongoDB Atlas or Cosmos DB

## Environment Variables Checklist

Before deploying, ensure these are set:

### Backend

- [ ] `MONGODB_URI` - MongoDB connection string
- [ ] `PORT` - Application port (usually 3001)
- [ ] `NODE_ENV` - Set to "production"
- [ ] `APP_URL` - Frontend URL (e.g., https://app.vercel.app)

### Frontend

- [ ] `NEXT_PUBLIC_API_URL` - Backend API URL

## Deployment Checklist

- [ ] All dependencies in package.json
- [ ] No hardcoded localhost URLs
- [ ] No secrets in code (use env vars)
- [ ] README.md exists at root
- [ ] .env.example files present
- [ ] .gitignore configured properly
- [ ] Database migrations completed
- [ ] Health check endpoint working
- [ ] Error handling in place
- [ ] CORS configured correctly

## Post-Deployment Testing

1. **Health Check**

   ```bash
   curl https://your-app.vercel.app/api/healthz
   ```

2. **Create Paste**

   ```bash
   curl -X POST https://your-app.vercel.app/api/pastes \
     -H "Content-Type: application/json" \
     -d '{"content":"Test"}'
   ```

3. **View Paste**
   - Visit returned URL in browser

## Monitoring & Logs

### Vercel

- Dashboard: https://vercel.com/dashboard
- Logs: Click project → Deployments → View Logs
- Analytics: Project Settings → Analytics

### Railway

- Dashboard: https://railway.app
- Logs: Select service → View Logs
- Metrics: Included in free tier

### Custom Server

- SSH into server
- Check logs: Use platform-specific log viewer
- Monitor resources: Use platform monitoring tools

## Scaling Considerations

### For High Traffic

1. Use managed MongoDB (Atlas, Cosmos DB)
2. Add caching layer (Redis)
3. Use CDN for frontend (Cloudflare, CloudFront)
4. Auto-scaling groups for backend
5. Rate limiting on API

### Cost Optimization

1. Use serverless for frontend (Vercel, Netlify)
2. Use MongoDB Atlas free tier (max 512MB)
3. Enable database TTL indexes (auto-cleanup)
4. Use edge functions for health checks
5. Monitor resource usage

## Troubleshooting Deployment

### Application Not Starting

```
Check environment variables
Verify database connection
Check logs for errors
Test locally first
```

### Database Connection Fails

```
Verify MONGODB_URI format
Check IP whitelist (if using Atlas)
Test connection string locally
Ensure network access rules
```

### Paste Content Not Persisting

```
Verify database is running
Check database write permissions
Monitor database space
Review error logs
```

### Slow Performance

```
Check database indexes
Enable query caching
Use CDN for static files
Optimize API response times
Monitor server resources
```

## CI/CD Setup (GitHub Actions)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Deploy to Vercel (Frontend)
        uses: vercel/action@v4
        with:
          working-directory: frontend
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}

      - name: Deploy to Railway (Backend)
        uses: railway/action@v1
        with:
          environment: production
        env:
          RAILWAY_API_TOKEN: ${{ secrets.RAILWAY_API_TOKEN }}
```

## Support & Resources

- Vercel Docs: https://vercel.com/docs
- MongoDB Docs: https://docs.mongodb.com
- Next.js Docs: https://nextjs.org/docs
- Express Docs: https://expressjs.com

---

Need help? Check the main README.md or reach out in your project repository.

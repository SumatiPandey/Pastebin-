# 📚 Documentation Index

Welcome to Pastebin Lite! This index helps you navigate all documentation and get started quickly.

## 🎯 Start Here

**New to this project?** Start with these in order:

1. **[QUICK_START.md](QUICK_START.md)** ⭐ (5 min read)
   - Installation commands
   - Quick API examples
   - Essential troubleshooting
   - **👉 Read this first!**

2. **[README.md](README.md)** (10 min read)
   - Complete project overview
   - Features and tech stack
   - All API endpoints explained
   - Design decisions

3. **[SETUP.md](SETUP.md)** (10 min read)
   - Step-by-step installation
   - Environment configuration
   - MongoDB setup options
   - Common issues & fixes

---

## 📖 Documentation by Use Case

### I want to...

#### Get the app running locally

→ See [SETUP.md](SETUP.md)

#### Create/test pastes

→ See [TESTING.md](TESTING.md)

#### Deploy to production

→ See [DEPLOYMENT.md](DEPLOYMENT.md)

#### Understand the project structure

→ See [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)

#### Read implementation details

→ See [IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md)

#### Work on backend API

→ See [backend/README.md](backend/README.md)

#### Work on frontend UI

→ See [frontend/README.md](frontend/README.md)

#### See curl examples for API

→ See [TESTING.md](TESTING.md)

---

## 📄 Complete Documentation Map

```
QUICK_START.md
├── Installation & Running
├── API Examples
├── File Structure
└── Troubleshooting

README.md
├── Project Overview
├── Features
├── Tech Stack
├── API Endpoints
├── Database Schema
├── Persistence Layer
├── Design Decisions
├── Deployment Options
└── Future Enhancements

SETUP.md
├── Prerequisites
├── Step-by-step Installation
├── MongoDB Configuration
├── Environment Setup
├── Running the Application
├── Testing with curl
├── Project Structure
├── Environment Variables
├── Troubleshooting
└── Next Steps

DEPLOYMENT.md
├── Vercel Deployment
├── Railway.app Deployment
├── Docker Deployment
├── Environment Variables
├── Post-Deployment Testing
├── Monitoring & Logs
├── Scaling Considerations
├── CI/CD Setup
└── Troubleshooting

TESTING.md
├── Health Check Tests
├── Create Paste Tests
├── Fetch Paste Tests
├── TTL/Expiry Tests
├── HTML View Tests
├── Concurrent Request Tests
├── Load Testing
├── Error Examples
├── Frontend Testing
└── Database Inspection

PROJECT_STRUCTURE.md
├── Complete File Structure
├── Quick Commands
├── All API Endpoints
├── Database Schema
├── Dependencies
├── Key Features
├── Security Features
├── User Flows
├── Testing Checklist
└── Documentation Overview

IMPLEMENTATION_SUMMARY.md
├── Complete Files List
├── Getting Started
├── Features Summary
├── API Overview
├── Database Info
├── Security Summary
├── Deployment Ready
├── Tech Stack Table
└── Next Steps

backend/README.md
├── Quick Start
├── API Endpoints (detailed)
├── Database Schema
├── Validation Rules
├── TEST_MODE Usage
├── Project Structure
├── Dependencies
├── Environment Variables
├── Troubleshooting
└── Deployment Notes

frontend/README.md
├── Quick Start
├── Pages Overview
├── Features
├── API Integration
├── Project Structure
├── Development
├── Styling Details
├── Error Handling
├── Deployment
├── Performance Tips
└── Accessibility Notes
```

---

## 🔑 Key Information Quick Links

### API Endpoints

- All 4 endpoints documented in [README.md#required-routes](README.md)
- Detailed examples in [TESTING.md](TESTING.md)
- Implementation in [backend/routes/api.js](backend/routes/api.js)

### Database

- Schema in [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)
- Model code in [backend/models/Paste.js](backend/models/Paste.js)
- MongoDB notes in [backend/README.md](backend/README.md)

### Environment Variables

- Template files: `.env.example` in backend/ and frontend/
- Complete guide: [SETUP.md#environment-variables](SETUP.md)
- Reference table: [README.md#environment-variables](README.md)

### Code Files

- Backend Entry: [backend/server.js](backend/server.js)
- API Routes: [backend/routes/api.js](backend/routes/api.js)
- HTML Routes: [backend/routes/pages.js](backend/routes/pages.js)
- DB Model: [backend/models/Paste.js](backend/models/Paste.js)
- Frontend Home: [frontend/pages/index.js](frontend/pages/index.js)
- Paste View: [frontend/pages/p/[id].js](frontend/pages/p/[id].js)

---

## 🚀 Getting Started Paths

### Path 1: I Want to Run This Locally (5-15 minutes)

1. Read [QUICK_START.md](QUICK_START.md)
2. Follow commands in [SETUP.md](SETUP.md)
3. Test with examples from [TESTING.md](TESTING.md)
4. **Done!** Your app is running

### Path 2: I Want to Deploy to Production (30-60 minutes)

1. Set up locally (Path 1)
2. Read [DEPLOYMENT.md](DEPLOYMENT.md)
3. Choose your platform (Vercel, Railway, etc.)
4. Follow platform-specific instructions
5. Set environment variables
6. Deploy!

### Path 3: I Want to Understand the Code (1-2 hours)

1. Read [README.md](README.md) for overview
2. Read [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) for architecture
3. Review [backend/README.md](backend/README.md) for API
4. Review [frontend/README.md](frontend/README.md) for UI
5. Read the actual code in backend/ and frontend/

### Path 4: I Want to Test Everything (30-45 minutes)

1. Get app running (Path 1)
2. Read [TESTING.md](TESTING.md)
3. Run all curl examples
4. Test from browser UI
5. Verify all endpoints work

---

## 📋 File Contents Summary

| File                      | Purpose                | Read Time |
| ------------------------- | ---------------------- | --------- |
| QUICK_START.md            | Get running fast       | 5 min     |
| README.md                 | Project overview       | 10 min    |
| SETUP.md                  | Detailed setup guide   | 10 min    |
| DEPLOYMENT.md             | Production deployment  | 15 min    |
| TESTING.md                | API testing guide      | 15 min    |
| PROJECT_STRUCTURE.md      | Code structure         | 10 min    |
| IMPLEMENTATION_SUMMARY.md | Implementation details | 10 min    |
| backend/README.md         | Backend documentation  | 10 min    |
| frontend/README.md        | Frontend documentation | 10 min    |

---

## 🔍 Finding Specific Information

### "How do I...?"

**...run the app locally?**
→ [SETUP.md](SETUP.md) or [QUICK_START.md](QUICK_START.md)

**...deploy to Vercel?**
→ [DEPLOYMENT.md](DEPLOYMENT.md)

**...create a paste via API?**
→ [TESTING.md](TESTING.md) for examples
→ [backend/README.md](backend/README.md) for details

**...fix a MongoDB error?**
→ [SETUP.md#troubleshooting](SETUP.md) or [backend/README.md](backend/README.md)

**...understand the database structure?**
→ [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)

**...test the view limit feature?**
→ [TESTING.md#test-3-view-limit-test](TESTING.md)

**...test the TTL feature?**
→ [TESTING.md#ttl-expiry-tests](TESTING.md)

**...modify the UI?**
→ [frontend/README.md](frontend/README.md)

**...add a new API endpoint?**
→ [backend/README.md](backend/README.md)

**...set up MongoDB?**
→ See [SETUP.md](SETUP.md) for MongoDB configuration

---

## ✅ Checklist: Have You...?

- [ ] Read [QUICK_START.md](QUICK_START.md)?
- [ ] Installed dependencies with `npm run install:all`?
- [ ] Set up `.env` files?
- [ ] Started MongoDB?
- [ ] Run the app with `npm run dev`?
- [ ] Tested at least one API endpoint?
- [ ] Viewed a paste in the browser?
- [ ] Read [README.md](README.md) for full understanding?

---

## 🆘 Need Help?

1. **Check the relevant README** for your component
   - [backend/README.md](backend/README.md) for API issues
   - [frontend/README.md](frontend/README.md) for UI issues

2. **Check Troubleshooting sections**
   - [SETUP.md#troubleshooting](SETUP.md)
   - [README.md#troubleshooting](README.md)

3. **Review test examples**
   - [TESTING.md](TESTING.md) shows all working scenarios

4. **Check deployment guide**
   - [DEPLOYMENT.md](DEPLOYMENT.md) for production issues

---

## 📱 Documentation Formats

All documentation is in **Markdown** format for easy reading:

- In any text editor
- On GitHub (automatic formatting)
- On any markdown viewer
- In VS Code with preview

---

## 🎯 Quick Command Reference

```bash
# Setup
npm run install:all

# Development
npm run dev                 # Both frontend and backend
npm run dev:backend         # Backend only
npm run dev:frontend        # Frontend only

# Production
npm run build              # Build for production
npm start                  # Start production server

# Testing
curl http://localhost:3001/api/healthz
```

---

## 📊 Documentation Statistics

- **Total Documentation Pages**: 9
- **Code Files**: 7
- **Configuration Files**: 5
- **Total Setup Time**: ~15 minutes
- **Lines of Documentation**: 1000+
- **API Examples**: 10+
- **Test Scenarios**: 15+

---

## 🎓 Learning Resources

For deeper understanding of technologies used:

- **MongoDB**: https://docs.mongodb.com
- **Mongoose**: https://mongoosejs.com
- **Express.js**: https://expressjs.com
- **Next.js**: https://nextjs.org
- **React**: https://react.dev
- **Node.js**: https://nodejs.org

---

## 📞 Quick Navigation

```
README.md              ← Main overview
├── QUICK_START.md    ← Get running (START HERE!)
├── SETUP.md          ← Detailed setup
├── TESTING.md        ← API testing
├── DEPLOYMENT.md     ← Production
├── PROJECT_STRUCTURE.md
├── IMPLEMENTATION_SUMMARY.md
├── backend/README.md
└── frontend/README.md
```

---

**Start with [QUICK_START.md](QUICK_START.md) and explore from there!**

Happy coding! 🚀

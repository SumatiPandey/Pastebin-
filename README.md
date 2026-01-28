# Pastebin Lite

A lightweight "Pastebin" clone built with Next.js (frontend), Node.js/Express (backend), and MongoDB (database). Users can create text pastes, optionally set expiry times (TTL) and view limits, and share them via shareable URLs.

## Project Structure

```
.
├── backend/          # Express.js API server
├── frontend/         # Next.js web application
└── README.md
```

## Features

- ✅ Create pastes with arbitrary text content
- ✅ Optional time-based expiry (TTL in seconds)
- ✅ Optional view count limits
- ✅ Shareable URLs for each paste (`/p/:id`)
- ✅ Safe HTML rendering (XSS protection)
- ✅ REST API with comprehensive error handling
- ✅ Deterministic time testing support via `TEST_MODE` environment variable
- ✅ MongoDB persistence layer
- ✅ CORS-enabled for cross-origin requests

## Tech Stack

- **Frontend**: Next.js 14, React 18
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Other**: Mongoose ODM, CORS middleware

## Prerequisites

- Node.js 16+ (recommended 18+)
- MongoDB 5.0+ (local instance or MongoDB Atlas connection string)
- npm or yarn

## Installation & Setup

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd pastebin-lite
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your MongoDB connection string
# MONGODB_URI=mongodb://localhost:27017/pastebin
# PORT=3001
# NODE_ENV=development
```

### 3. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Create .env.local file
cp .env.example .env.local

# Edit .env.local if needed
# NEXT_PUBLIC_API_URL=http://localhost:3001
```

## Running Locally

### Terminal 1: Backend

```bash
cd backend
npm run dev
# or
npm start
```

The backend will run on `http://localhost:3001`

### Terminal 2: Frontend

```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:3000`

Open [http://localhost:3000](http://localhost:3000) in your browser to access the application.

## API Endpoints

### Health Check

```
GET /api/healthz
Response: { "ok": true }
```

### Create Paste

```
POST /api/pastes
Content-Type: application/json

Request:
{
  "content": "Your paste content",
  "ttl_seconds": 3600,        // optional
  "max_views": 5              // optional
}

Response (201):
{
  "id": "abc123",
  "url": "https://your-app.vercel.app/p/abc123"
}
```

### Fetch Paste (API)

```
GET /api/pastes/:id
Response (200):
{
  "content": "Your paste content",
  "remaining_views": 4,
  "expires_at": "2026-01-01T00:00:00.000Z"
}
```

### View Paste (HTML)

```
GET /p/:id
Response: HTML page with paste content (safe for XSS)
```

## Persistence Layer

**Choice**: MongoDB with Mongoose ODM

### Why MongoDB?

1. **Document Model**: Ideal for storing unstructured paste data
2. **TTL Indexes**: Built-in support for automatic expiry via TTL indexes
3. **Serverless Ready**: Works seamlessly with serverless platforms like Vercel
4. **Scalability**: Handles high read/write volumes efficiently
5. **Flexibility**: Schema is flexible for future enhancements

### Database Configuration

The backend uses MongoDB with Mongoose for object modeling. The TTL expiry is handled both by:

- MongoDB TTL index on `expires_at` field (automatic deletion after TTL)
- Application-level checks to ensure immediate unavailability

## Design Decisions

### 1. Separate Frontend/Backend

- **Reason**: Clean separation of concerns; easy to deploy independently
- **Benefit**: Frontend can be cached on CDN, backend handles all business logic

### 2. MongoDB with TTL Indexes

- **Reason**: Automatic cleanup of expired documents reduces storage cost
- **Note**: Application also validates expiry on each request for immediate unavailability

### 3. View Counting at API Level

- **Reason**: Ensures accurate tracking of paste access
- **Note**: View count is incremented after validation, preventing race conditions

### 4. Unique ID Generation

- **Reason**: Using `Math.random()` for simplicity; suitable for low-collision scenarios
- **Future**: Can be replaced with UUID or nanoid for production

### 5. HTML Escaping

- **Reason**: Prevents XSS attacks when rendering paste content in browser
- **Implementation**: All special characters are escaped before HTML rendering

### 6. TEST_MODE Support

- **Reason**: Enables deterministic testing of TTL/expiry logic
- **Usage**: Set `TEST_MODE=1` environment variable and pass `x-test-now-ms` header

## Environment Variables

### Backend (.env)

```
MONGODB_URI=mongodb://localhost:27017/pastebin
PORT=3001
NODE_ENV=development
TEST_MODE=0
APP_URL=http://localhost:3000
```

### Frontend (.env.local)

```
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## Testing

### Manual Testing

1. Create a paste with TTL and view limit
2. Test the shareable link immediately
3. Verify view count decrements
4. Test paste becomes unavailable after view limit or expiry

### Automated Testing

The API supports the `TEST_MODE` environment variable for deterministic testing:

```bash
TEST_MODE=1 npm start
```

Then use the `x-test-now-ms` header in requests to simulate time progression.

## Error Handling

- Invalid input returns **400** with error JSON
- Expired/unavailable pastes return **404** with error JSON
- Server errors return **500** with error JSON
- All responses include proper Content-Type headers

## Security Considerations

1. **XSS Protection**: All HTML content is properly escaped
2. **Input Validation**: Strict validation of all API inputs
3. **No Secrets**: No hardcoded credentials or API keys
4. **Stateless Backend**: Each request is independent (serverless-safe)

## Deployment

### Option 1: Vercel (Recommended)

1. Push code to GitHub
2. Connect Vercel to your repo
3. Set environment variables in Vercel dashboard
4. Deploy backend as serverless function OR use external MongoDB Atlas
5. Deploy frontend with NEXT_PUBLIC_API_URL pointing to backend

### Option 2: Traditional Hosting

- Deploy backend to any Node.js hosting (Heroku, Railway, Render, etc.)
- Deploy frontend to Vercel, Netlify, or any static host
- Set `NEXT_PUBLIC_API_URL` to your backend URL

## File Structure

```
backend/
├── models/
│   └── Paste.js              # MongoDB schema
├── routes/
│   ├── api.js               # API endpoints (/api/*)
│   └── pages.js             # HTML endpoints (/p/*)
├── server.js                # Express app entry point
├── package.json
├── .env.example
└── .gitignore

frontend/
├── pages/
│   ├── index.js             # Home page (create paste)
│   ├── p/[id].js            # View paste page
│   ├── _app.js              # Next.js app wrapper
│   ├── styles.module.css    # Home styles
│   └── view.module.css      # View page styles
├── package.json
├── next.config.js
├── .env.example
├── .gitignore
└── tsconfig.json
```

## Common Issues & Solutions

### MongoDB Connection Error

```
Error: MongoError: connect ECONNREFUSED
```

**Solution**: Ensure MongoDB is running locally or provide correct MongoDB Atlas connection string in `.env`

### CORS Error

```
Access to XMLHttpRequest blocked by CORS policy
```

**Solution**: Backend has CORS enabled for all origins. Ensure `NEXT_PUBLIC_API_URL` matches your backend URL.

### Paste Not Found

- Check paste ID in URL matches database
- Verify MongoDB connection is active
- Check if paste has expired or exceeded view limit

## Future Enhancements

- [ ] User authentication (optional)
- [ ] Syntax highlighting for code pastes
- [ ] Paste categorization/tagging
- [ ] Rate limiting on paste creation
- [ ] Analytics dashboard
- [ ] Custom paste IDs
- [ ] QR code generation for sharing
- [ ] Dark mode UI

## License

MIT

---

**Questions?** Check the individual README files in `backend/` and `frontend/` directories.

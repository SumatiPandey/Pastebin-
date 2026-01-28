# Backend API

Express.js server for Pastebin Lite. Handles all API requests, database operations, and paste management.

## Quick Start

### Installation

```bash
npm install
```

### Configuration

Create a `.env` file (copy from `.env.example`):

```
MONGODB_URI=mongodb://localhost:27017/pastebin
PORT=3001
NODE_ENV=development
TEST_MODE=0
APP_URL=http://localhost:3000
```

### Running

```bash
# Production
npm start

# Development with auto-reload
npm run dev
```

Server runs on `http://localhost:3001`

## API Endpoints

### 1. Health Check

```
GET /api/healthz
```

Returns: `{ "ok": true }` if database is connected

### 2. Create Paste

```
POST /api/pastes
Content-Type: application/json

{
  "content": "Your text here",
  "ttl_seconds": 3600,    // optional
  "max_views": 5          // optional
}
```

Response (201):

```json
{
  "id": "abc123def456",
  "url": "http://localhost:3000/p/abc123def456"
}
```

### 3. Fetch Paste (API)

```
GET /api/pastes/:id
```

Response (200):

```json
{
  "content": "Your text here",
  "remaining_views": 4,
  "expires_at": "2026-01-29T12:00:00.000Z"
}
```

### 4. View Paste (HTML)

```
GET /p/:id
```

Returns HTML page with paste content (safe from XSS)

## Database Schema

### Paste Model

```javascript
{
  _id: String,              // Unique paste ID
  content: String,          // Paste text content
  ttl_seconds: Number,      // Time-to-live in seconds (optional)
  max_views: Number,        // Maximum view count (optional)
  views: Number,            // Current view count
  created_at: Date,         // Creation timestamp
  expires_at: Date          // Expiry timestamp (optional)
}
```

## Validation Rules

- **content**: Required, non-empty string
- **ttl_seconds**: Optional, must be integer ≥ 1
- **max_views**: Optional, must be integer ≥ 1

## Testing with TEST_MODE

For deterministic testing, set environment variable and use header:

```bash
TEST_MODE=1 npm start
```

Then send requests with:

```
x-test-now-ms: 1706486400000
```

This header overrides the system time for TTL calculations.

## Project Structure

```
backend/
├── models/
│   └── Paste.js        # MongoDB schema
├── routes/
│   ├── api.js          # API endpoints
│   └── pages.js        # HTML endpoints
├── server.js           # Express entry point
├── package.json
└── .env.example
```

## Key Implementation Details

### 1. TTL Handling

- MongoDB TTL index automatically deletes expired documents
- API also checks expiry on each request for immediate unavailability
- Supports TEST_MODE for deterministic testing

### 2. View Counting

- Each API fetch increments view count
- HTML page views also count
- Once limit reached, paste returns 404

### 3. Error Handling

- Invalid input → 400 Bad Request
- Expired/unavailable paste → 404 Not Found
- Server error → 500 Internal Server Error

### 4. CORS

- Enabled for all origins
- Necessary for frontend running on different port

## Dependencies

- **express**: Web framework
- **mongoose**: MongoDB ODM
- **cors**: Cross-origin resource sharing
- **dotenv**: Environment variables
- **nodemon**: Development auto-reload

## Environment Variables Reference

| Variable    | Default                            | Purpose                      |
| ----------- | ---------------------------------- | ---------------------------- |
| MONGODB_URI | mongodb://localhost:27017/pastebin | Database connection          |
| PORT        | 3001                               | Server port                  |
| NODE_ENV    | development                        | Environment mode             |
| TEST_MODE   | 0                                  | Enable deterministic testing |
| APP_URL     | http://localhost:3000              | Frontend URL for paste links |

## Troubleshooting

### MongoDB Connection Failed

- Ensure MongoDB is running: `mongod`
- Check connection string in .env
- Verify database name and credentials

### Port Already in Use

```bash
# Change PORT in .env or use:
PORT=3002 npm start
```

### CORS Issues

- Backend has CORS enabled by default
- Frontend should use correct API_URL
- Check browser console for specific CORS errors

## Deployment

### Vercel (Serverless)

1. Backend must use MongoDB Atlas (not local)
2. Deploy as serverless functions
3. Set MONGODB_URI to MongoDB Atlas connection string

### Traditional Hosting (Heroku, Railway, Render)

```bash
# Set environment variables in hosting provider
npm install
npm start
```

## Notes

- All timestamps are in UTC
- Paste IDs are randomly generated (can be customized)
- No user authentication in this version
- Suitable for low-scale, personal use cases

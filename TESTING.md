# Testing & Example Requests

Complete guide for testing the Pastebin Lite API with example requests.

## Prerequisites

- Backend running on `http://localhost:3001`
- MongoDB connected and running
- curl or Postman installed

## Health Check

### Test the API is responding

```bash
curl -i http://localhost:3001/api/healthz
```

Expected Response:

```
HTTP/1.1 200 OK
Content-Type: application/json

{"ok":true}
```

## Create Paste Tests

### Test 1: Basic Paste (No Constraints)

```bash
curl -X POST http://localhost:3001/api/pastes \
  -H "Content-Type: application/json" \
  -d '{
    "content": "Hello, World!"
  }'
```

Expected Response (201):

```json
{
  "id": "abc123def456",
  "url": "http://localhost:3000/p/abc123def456"
}
```

### Test 2: Paste with TTL Only

```bash
curl -X POST http://localhost:3001/api/pastes \
  -H "Content-Type: application/json" \
  -d '{
    "content": "This will expire in 1 hour",
    "ttl_seconds": 3600
  }'
```

### Test 3: Paste with View Limit Only

```bash
curl -X POST http://localhost:3001/api/pastes \
  -H "Content-Type: application/json" \
  -d '{
    "content": "Only 5 people can view this",
    "max_views": 5
  }'
```

### Test 4: Paste with Both Constraints

```bash
curl -X POST http://localhost:3001/api/pastes \
  -H "Content-Type: application/json" \
  -d '{
    "content": "This expires in 1 hour OR after 5 views, whichever comes first",
    "ttl_seconds": 3600,
    "max_views": 5
  }'
```

### Test 5: Empty Content (Should Fail)

```bash
curl -X POST http://localhost:3001/api/pastes \
  -H "Content-Type: application/json" \
  -d '{
    "content": ""
  }'
```

Expected Response (400):

```json
{
  "error": "content is required and must be a non-empty string"
}
```

### Test 6: Invalid TTL (Should Fail)

```bash
curl -X POST http://localhost:3001/api/pastes \
  -H "Content-Type: application/json" \
  -d '{
    "content": "Valid content",
    "ttl_seconds": -1
  }'
```

Expected Response (400):

```json
{
  "error": "ttl_seconds must be an integer >= 1"
}
```

### Test 7: Invalid View Limit (Should Fail)

```bash
curl -X POST http://localhost:3001/api/pastes \
  -H "Content-Type: application/json" \
  -d '{
    "content": "Valid content",
    "max_views": 0
  }'
```

Expected Response (400):

```json
{
  "error": "max_views must be an integer >= 1"
}
```

## Fetch Paste Tests

### Test 1: Fetch Existing Paste

```bash
# First create a paste
PASTE_ID=$(curl -s -X POST http://localhost:3001/api/pastes \
  -H "Content-Type: application/json" \
  -d '{"content":"Test content"}' | jq -r '.id')

# Then fetch it
curl http://localhost:3001/api/pastes/$PASTE_ID
```

Expected Response (200):

```json
{
  "content": "Test content",
  "remaining_views": null,
  "expires_at": null
}
```

### Test 2: Fetch Non-Existent Paste

```bash
curl http://localhost:3001/api/pastes/nonexistent
```

Expected Response (404):

```json
{
  "error": "Paste not found"
}
```

### Test 3: View Limit Test

```bash
# Create paste with max_views = 2
PASTE_ID=$(curl -s -X POST http://localhost:3001/api/pastes \
  -H "Content-Type: application/json" \
  -d '{"content":"Limited content","max_views":2}' | jq -r '.id')

# First fetch - should succeed
echo "First fetch:"
curl http://localhost:3001/api/pastes/$PASTE_ID | jq '.remaining_views'
# Output: 1

# Second fetch - should succeed
echo "Second fetch:"
curl http://localhost:3001/api/pastes/$PASTE_ID | jq '.remaining_views'
# Output: 0

# Third fetch - should fail
echo "Third fetch:"
curl http://localhost:3001/api/pastes/$PASTE_ID
# Output: {"error":"View limit exceeded"}
```

## TTL/Expiry Tests

### Test with Deterministic Time

Enable TEST_MODE:

```bash
# Edit backend/.env
TEST_MODE=1

# Restart backend
npm run dev
```

### Test 1: Expired Paste

```bash
# Create paste with 1 hour TTL
PASTE_ID=$(curl -s -X POST http://localhost:3001/api/pastes \
  -H "Content-Type: application/json" \
  -d '{"content":"Will expire","ttl_seconds":3600}' | jq -r '.id')

# Fetch immediately (should succeed)
curl -H "x-test-now-ms: 1706486400000" http://localhost:3001/api/pastes/$PASTE_ID
# Should work

# Fetch after 2 hours (should fail)
# 3600000 ms = 1 hour, so add 7200000 ms (2 hours) to original time
curl -H "x-test-now-ms: 1706493600000" http://localhost:3001/api/pastes/$PASTE_ID
# Should return 404: {"error":"Paste has expired"}
```

### Test 2: Check Expires_at Field

```bash
curl -s http://localhost:3001/api/pastes/$PASTE_ID | jq '.expires_at'
# Output: "2026-01-29T12:00:00.000Z"
```

## HTML View Tests

### Test 1: View Paste in Browser

```bash
# Create a paste
PASTE_ID=$(curl -s -X POST http://localhost:3001/api/pastes \
  -H "Content-Type: application/json" \
  -d '{"content":"<script>alert(\"XSS\")</script>"}' | jq -r '.id')

# Visit in browser
echo "http://localhost:3001/p/$PASTE_ID"

# Or curl it
curl http://localhost:3001/p/$PASTE_ID
```

Expected: HTML page with escaped content (no script execution)

### Test 2: XSS Protection

```bash
# Create paste with potential XSS
curl -s -X POST http://localhost:3001/api/pastes \
  -H "Content-Type: application/json" \
  -d '{
    "content": "<img src=x onerror=\"alert(1)\">\n<script>alert(2)</script>"
  }' | jq -r '.id'
```

View the paste - content should be safely escaped, no code execution

## Concurrent Request Tests

### Test 1: Multiple Views Simultaneously

```bash
# Create paste with max_views = 1
PASTE_ID=$(curl -s -X POST http://localhost:3001/api/pastes \
  -H "Content-Type: application/json" \
  -d '{"content":"Limited","max_views":1}' | jq -r '.id')

# Send 5 requests simultaneously
for i in {1..5}; do
  curl http://localhost:3001/api/pastes/$PASTE_ID &
done
wait

# Only first should succeed, rest should get 404
```

## Load Testing

### Using Apache Bench

```bash
# Create a paste first
PASTE_ID="abc123"

# Test health check endpoint
ab -n 100 -c 10 http://localhost:3001/api/healthz

# Test fetching a paste
ab -n 100 -c 10 http://localhost:3001/api/pastes/$PASTE_ID
```

### Using wrk

```bash
wrk -t4 -c100 -d30s http://localhost:3001/api/healthz
```

## Error Response Examples

### 400 Bad Request

```json
{
  "error": "content is required and must be a non-empty string"
}
```

### 404 Not Found

```json
{
  "error": "Paste not found"
}
```

### 500 Internal Server Error

```json
{
  "error": "Failed to create paste"
}
```

## Testing Checklist

- [ ] Health check returns 200
- [ ] Create paste with no constraints
- [ ] Create paste with TTL
- [ ] Create paste with max views
- [ ] Create paste with both constraints
- [ ] Fetch existing paste
- [ ] Fetch non-existent paste (404)
- [ ] View limit enforcement
- [ ] TTL expiration
- [ ] XSS protection
- [ ] Invalid input validation
- [ ] Concurrent requests handling
- [ ] Empty content rejection
- [ ] Negative TTL rejection
- [ ] Zero view limit rejection
- [ ] HTML rendering safety
- [ ] API response Content-Type
- [ ] Remaining views calculation
- [ ] Expires at timestamp format

## Frontend Testing

### Test 1: Create Paste from UI

1. Open http://localhost:3000
2. Enter text "Test paste"
3. Click "Create Paste"
4. Copy URL from success message
5. Paste URL in new tab
6. Verify content displays

### Test 2: Copy to Clipboard

1. Create a paste
2. Click "Copy" button
3. Verify success message
4. Paste URL somewhere to confirm copy worked

### Test 3: Share with Constraints

1. Create paste with:
   - Content: "Limited access"
   - TTL: 3600 (1 hour)
   - Max views: 2
2. Copy URL
3. Test view limits and expiry

## Example Paste Content

### Code Example

```bash
curl -X POST http://localhost:3001/api/pastes \
  -H "Content-Type: application/json" \
  -d '{
    "content": "function hello() {\n  console.log(\"Hello, World!\");\n}\n\nhello();",
    "ttl_seconds": 86400
  }'
```

### Markdown Example

```bash
curl -X POST http://localhost:3001/api/pastes \
  -H "Content-Type: application/json" \
  -d '{
    "content": "# Welcome\n\n## Getting Started\n\n- Step 1\n- Step 2\n- Step 3\n\nDone!",
    "max_views": 10
  }'
```

### Large Content

```bash
# Generate 100KB of text
TEXT=$(head -c 100000 /dev/urandom | tr -cd '\n[:alnum:]' | cut -c1-100000)

curl -X POST http://localhost:3001/api/pastes \
  -H "Content-Type: application/json" \
  -d "{\"content\": \"$TEXT\"}"
```

## Debugging

### Enable Verbose Output

```bash
# Add -v flag for verbose output
curl -v http://localhost:3001/api/healthz

# Or -i to include headers
curl -i http://localhost:3001/api/healthz
```

### Check Backend Logs

```bash
# Backend terminal should show:
# Connected to MongoDB
# Server running on http://localhost:3001
# GET /api/healthz
# POST /api/pastes
# etc.
```

### Database Inspection

```bash
# Connect to MongoDB
mongo pastebin

# Check pastes
db.pastes.find()

# Check specific paste
db.pastes.findOne({_id: "abc123"})

# Count total pastes
db.pastes.countDocuments()
```

---

**Tip**: Save these commands in a test script for easy repeatability!

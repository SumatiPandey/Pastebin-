# Frontend UI

Next.js web application for Pastebin Lite. Provides user interface for creating and viewing pastes.

## Quick Start

### Installation

```bash
npm install
```

### Configuration

Create a `.env.local` file (copy from `.env.example`):

```
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### Running

```bash
# Development server
npm run dev

# Production build
npm run build
npm start
```

Application runs on `http://localhost:3000`

## Pages

### Home Page (`/`)

- **Purpose**: Create new pastes
- **Features**:
  - Text area for paste content
  - Optional TTL input (seconds)
  - Optional view limit input
  - Copy-to-clipboard for generated URL
  - Real-time validation

### Paste View Page (`/p/:id`)

- **Purpose**: Display paste content
- **Features**:
  - Safe HTML rendering (XSS protected)
  - Copy content button
  - Error handling for expired/unavailable pastes
  - Link back to home

## Components & Styling

### Pages

```
pages/
├── index.js              # Home - create paste
├── p/[id].js            # View paste
├── _app.js              # App wrapper
├── styles.module.css    # Home styles
└── view.module.css      # View styles
```

### Styling Approach

- **CSS Modules**: Scoped styling for components
- **Color Scheme**: Purple gradient theme (#667eea to #764ba2)
- **Responsive**: Mobile-friendly design
- **Dark Text**: High contrast for accessibility

## Features

- ✅ Create pastes with optional constraints
- ✅ Share via copy-to-clipboard URL
- ✅ View pastes in secure HTML renderer
- ✅ Responsive mobile design
- ✅ Error messages for invalid input
- ✅ Loading states during requests
- ✅ Success feedback after paste creation

## API Integration

Frontend communicates with backend via:

```
POST /api/pastes              # Create
GET /api/pastes/:id           # Fetch (for validation)
GET /p/:id                    # View in browser
```

## Environment Variables

| Variable            | Default               | Purpose         |
| ------------------- | --------------------- | --------------- |
| NEXT_PUBLIC_API_URL | http://localhost:3001 | Backend API URL |

## Development

### Local Development

```bash
npm run dev
```

### Build for Production

```bash
npm run build
npm start
```

### Lint Code

```bash
npm run lint
```

## Project Structure

```
frontend/
├── pages/
│   ├── index.js           # Home page
│   ├── p/
│   │   └── [id].js        # Paste view page
│   ├── _app.js            # App wrapper
│   ├── styles.module.css  # Home styles
│   └── view.module.css    # View styles
├── next.config.js         # Next.js config
├── package.json
├── tsconfig.json
└── .env.example
```

## Key Features Explained

### Server-Side Rendering

The `/p/:id` page uses `getServerSideProps` to fetch paste content server-side, ensuring proper error handling and SEO.

### Form Validation

1. Frontend validates input before sending
2. Backend validates on receive
3. Proper error messages shown to user

### XSS Protection

- All paste content is HTML-escaped before rendering
- No execution of scripts in paste content
- Safe for displaying user-generated content

### Copy to Clipboard

- One-click copy of generated URL
- Feedback message confirms copy
- Fallback for older browsers

## Styling Details

### Color Palette

- **Primary**: Purple gradient (#667eea → #764ba2)
- **Success**: Light green (#efe, #6a6)
- **Error**: Light red (#fee, #c33)
- **Background**: Light gray (#f5f5f5)

### Typography

- **Sans-serif**: System fonts for UI
- **Monospace**: Monaco, Menlo for code/paste content
- **Font sizes**: 14px base, 16px inputs, 32px headings

### Responsive Breakpoints

- **Mobile**: Max 600px (single column for options)
- **Desktop**: Full layout with 2-column grid

## Dependencies

- **next**: React framework
- **react**: UI library
- **axios**: HTTP client (included but using fetch)

## Error Handling

### Frontend Errors

- Empty content validation
- Network request failures
- Invalid paste URL detection

### Backend Errors

- 400: Invalid input
- 404: Paste not found/expired
- 500: Server error

All errors are displayed to user in readable format.

## Deployment

### Vercel (Recommended)

1. Connect GitHub repo to Vercel
2. Set `NEXT_PUBLIC_API_URL` in environment variables
3. Deploy automatically on push

### Other Platforms (Netlify, etc.)

1. Build: `npm run build`
2. Output directory: `.next`
3. Set environment variables
4. Deploy static files

## Browser Support

- Chrome/Edge: Latest
- Firefox: Latest
- Safari: Latest
- Mobile browsers: Latest versions

## Performance

- Optimized images and assets
- CSS Modules for efficient styling
- Server-side rendering for initial load
- Fast paste fetching and display

## Accessibility

- Semantic HTML
- Form labels for all inputs
- Proper contrast ratios
- Keyboard navigation support

## Tips & Best Practices

1. **Always set NEXT_PUBLIC_API_URL** before deployment
2. **Use HTTPS** in production for secure communication
3. **Test error flows** (expired pastes, invalid IDs)
4. **Monitor API response times** for UX
5. **Use environment variables** for configuration

## Troubleshooting

### API Connection Failed

```
Check NEXT_PUBLIC_API_URL in .env.local
Ensure backend server is running on correct port
```

### Paste Not Loading

```
Verify paste ID in URL
Check if paste has expired
Confirm API is responding (test /api/healthz)
```

### Styling Not Applied

```
Restart dev server: npm run dev
Clear Next.js cache: rm -rf .next
```

## Notes

- `NEXT_PUBLIC_` prefix makes variables available in browser
- Never put secrets in NEXT_PUBLIC variables
- Server-side props fetch happens on every request
- Static generation could be added for better performance

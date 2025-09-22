# Deployment Guide

## Issues Fixed

✅ **Build Errors Resolved:**
- Fixed ESLint errors with unescaped quotes in `projects.tsx`
- Made environment variables optional for graceful degradation
- Updated API route to handle missing Resend API key
- Configured ESLint to treat warnings as non-blocking

## Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# Required for email functionality
RESEND_API_KEY=your_resend_api_key_here

# Optional - for real-time features
NEXT_PUBLIC_WS_URL=your_websocket_url_here

# Optional - for analytics
UMAMI_DOMAIN=your_umami_domain_here
UMAMI_SITE_ID=your_umami_site_id_here
```

### Getting API Keys

1. **Resend API Key** (for contact form):
   - Sign up at [resend.com](https://resend.com)
   - Create an API key in your dashboard
   - Add it to your environment variables

2. **WebSocket URL** (optional - for real-time cursors):
   - Deploy a Socket.IO server
   - Set the URL in `NEXT_PUBLIC_WS_URL`

3. **Umami Analytics** (optional):
   - Set up Umami analytics
   - Add domain and site ID to environment variables

## Deployment Options

### 1. Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
```

### 2. Netlify
```bash
# Build the project
npm run build

# Deploy the .next folder
# Set environment variables in Netlify dashboard
```

### 3. Other Platforms
The project is now configured to work with any Node.js hosting platform that supports Next.js.

## Build Commands

```bash
# Development
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint (optional)
npm run lint
```

## Features Status

- ✅ **Static Pages**: All pages build successfully
- ✅ **Contact Form**: Works with Resend API key
- ✅ **Real-time Features**: Gracefully disabled without WebSocket URL
- ✅ **Analytics**: Optional Umami integration
- ✅ **3D Animations**: Spline animations work in production
- ✅ **Responsive Design**: Mobile-friendly

## Troubleshooting

### Build Fails
- Ensure all environment variables are set correctly
- Check that all dependencies are installed: `npm install`

### Contact Form Not Working
- Verify `RESEND_API_KEY` is set correctly
- Check Resend dashboard for API key validity

### Real-time Features Not Working
- Set `NEXT_PUBLIC_WS_URL` environment variable
- Ensure WebSocket server is running and accessible

### Performance Issues
- The build includes optimizations for production
- Images are optimized automatically
- Static pages are pre-rendered for better performance

## Production Checklist

- [ ] Set all required environment variables
- [ ] Test contact form functionality
- [ ] Verify all pages load correctly
- [ ] Check mobile responsiveness
- [ ] Test 3D animations and interactions
- [ ] Verify SEO metadata is working
- [ ] Check analytics integration (if enabled)

## Support

If you encounter any issues during deployment, check:
1. Environment variables are set correctly
2. All dependencies are installed
3. Build process completes without errors
4. Hosting platform supports Next.js features

# Frontend2 Quick Start Guide

Get up and running in 5 minutes!

## Prerequisites
- Node.js 18+ installed
- Backend running on `http://127.0.0.1:8000`
- Code editor (VS Code recommended)

## Installation (2 minutes)

```bash
# Navigate to Frontend2
cd Frontend2

# Install dependencies
npm install

# Create .env file
echo "VITE_BASE_URL=http://127.0.0.1:8000" > .env
echo "VITE_GOOGLE_CLIENT_ID=your_client_id" >> .env

# Start dev server
npm run dev
```

Your app is now live at `http://localhost:5173` 🚀

## First Steps

### 1. Test Authentication (1 minute)
1. Click "Sign Up" button
2. Fill in: email, password, name
3. Password must have: 8+ chars, 1 uppercase, 1 number
4. Enter OTP sent to your email (check console or backend for dev OTP)
5. You're logged in! ✅

### 2. Create Your First Post (2 minutes)
1. Click "Dashboard" after login
2. Click "New Post" button
3. Fill in:
   - **Title**: "My First Post"
   - **Content**: "This is my first post!"
4. Leave status as "Draft"
5. Click "Create Post"

### 3. Add Media to Post (1 minute)
1. Post created successfully
2. You'll see "Add Media" section
3. Click upload zone
4. Select an image (JPG/PNG)
5. Click "Upload 1 File"
6. Image is now attached!

### 4. Publish Post (1 minute)
1. Change status from "Draft" to "Published"
2. Click "Update Post"
3. Now go to "Explore" → "Blog"
4. Your post appears in the list! 🎉

## Key Paths

| Route | Purpose | Protected |
|-------|---------|-----------|
| `/` | Home page | ❌ |
| `/login` | Sign in | ❌ |
| `/register` | Sign up | ❌ |
| `/verify-otp` | Email verification | ❌ |
| `/blog` | Public blog | ❌ |
| `/blog/:id` | Post detail | ❌ |
| `/dashboard` | Your posts | ✅ |
| `/dashboard/create-post` | New post | ✅ |
| `/admin` | Admin panel | ✅ Admin only |

## Common Tasks

### Create a Post with Media
```
1. Dashboard → New Post
2. Fill title & content
3. Save as Draft
4. Media upload appears
5. Select & upload files
6. Change status to Published
7. Update Post
```

### Comment on a Post
```
1. Go to /blog
2. Click any post
3. Scroll to comments
4. Enter comment text
5. Click "Post Comment"
```

### Like a Post
```
1. View post detail (/blog/:id)
2. Click heart icon
3. Like count increases
4. Click again to unlike
```

### Delete Your Post
```
1. Dashboard → Published/Drafts tab
2. Find your post
3. Click delete (trash icon)
4. Confirm deletion
```

## Environment Variables

```env
# Required
VITE_BASE_URL=http://127.0.0.1:8000

# Optional (for Google login)
VITE_GOOGLE_CLIENT_ID=your_google_client_id
```

## Troubleshooting

### "Cannot reach backend"
- Ensure Backend is running: `python -m uvicorn app.main:app --reload --port 8000`
- Check VITE_BASE_URL in .env matches your backend

### "Login not working"
- Check email/password are correct
- Verify backend database has the user
- Check browser console for error details

### "Files not uploading"
- Ensure Azure Blob Storage is configured in backend
- Check file is JPEG, PNG, or MP4
- File should be under 500MB

### "Comments not appearing"
- Refresh the page
- Check you're logged in
- Ensure post exists and is published

## Useful Commands

```bash
# Development
npm run dev              # Start dev server (port 5173)

# Production
npm run build            # Build for production
npm run preview         # Preview production build

# Code Quality
npm run lint            # Run ESLint
npm run lint --fix      # Auto-fix lint issues

# Other
npm install             # Install dependencies
npm update              # Update packages
```

## File Structure at a Glance

```
src/
├── pages/           # Page components (auth, dashboard, blog, etc)
├── components/      # Reusable UI components
├── services/        # API calls and backend integration
├── store/          # Zustand state management
├── hooks/          # Custom React hooks
├── types/          # TypeScript type definitions
├── utils/          # Helper functions
├── App.tsx         # Main app with routing
└── main.tsx        # React entry point
```

## API Response Format

All API responses follow this format:
```typescript
{
  success: boolean,
  data: any,           // The actual response data
  message: string,     // Human-readable message
  error?: {
    code: string,      // Error code
    message: string    // Error description
  }
}
```

## Testing Credentials

For development, use any credentials following these rules:
- Email: Valid email format (required for OTP)
- Password: 8+ chars, 1 uppercase, 1 number
- Name: 2-50 characters

For testing, Backend might send OTP to console or email service.

## Next Steps

1. ✅ Understand the authentication flow
2. ✅ Create and manage posts
3. ✅ Upload media files
4. ✅ Interact with other posts (comments, likes)
5. Try advanced features:
   - WebSocket notifications
   - Admin panel
   - Report system
   - Password reset

## Need Help?

1. Check `IMPLEMENTATION_GUIDE.md` for detailed docs
2. Check `SETUP_GUIDE.md` for architecture details
3. Review `src/services/` for API integration examples
4. Check browser console for errors (F12)
5. Check backend logs for server-side issues

## Production Deployment

Before deploying:
```bash
# Build
npm run build

# Creates dist/ folder
# Deploy dist/ to hosting service

# Update VITE_BASE_URL to production backend URL
```

---

**Happy coding! 🚀**

Questions? Check the docs or review the implementation guide.

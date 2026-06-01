# Frontend2 - Professional CMS Interface

A production-ready, industry-grade React/TypeScript frontend for the Content Management System with complete backend integration.

## 🚀 Features

### Authentication System
- **Registration** - Email-based signup with validation
- **OTP Verification** - Secure email verification flow
- **Login** - JWT-based authentication with persistent sessions
- **Password Reset** - Forgot password with OTP recovery
- **Google OAuth** - Social login integration
- **Session Management** - Automatic token refresh and logout handling

### Blog & Content Management
- **Dashboard** - User's published posts and drafts at a glance
- **Create/Edit Posts** - Rich text editor with status management
- **Media Upload** - Support for images and videos
- **Blog Listing** - Published posts with pagination
- **Post Details** - Full post view with media gallery

### Interactions
- **Comments** - Add, view, delete comments on posts
- **Likes** - Toggle like/unlike functionality
- **Real-time Notifications** - WebSocket-based notification system
- **Notification Center** - View notification history

### Admin Features
- **User Management** - View and manage authors
- **Content Moderation** - Review and manage all posts
- **Report System** - Handle user reports on content
- **Audit Logs** - Track administrative actions
- **Analytics** - View platform statistics

### UI/UX Features
- **Responsive Design** - Mobile, tablet, desktop optimized
- **Dark Mode Ready** - Theme switching capability
- **Loading States** - Skeleton loaders and spinners
- **Error Handling** - User-friendly error messages
- **Toast Notifications** - Success/error/info feedback
- **Form Validation** - Client-side validation with error displays
- **Accessibility** - WCAG compliance features

## 📦 Tech Stack

### Core
- **React 19** - Latest React with hooks
- **TypeScript** - Type-safe development
- **React Router v7** - Client-side routing
- **Vite** - Lightning-fast build tool

### State Management
- **Zustand** - Lightweight state management

### Styling
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS processing

### API & Data
- **Axios** - HTTP client with interceptors
- **date-fns** - Date manipulation and formatting

### UI Components
- **Lucide React** - Beautiful SVG icons
- **React Hot Toast** - Toast notifications
- **React Hook Form** - Efficient form handling

## 🏗️ Project Structure

```
Frontend2/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   └── Sidebar.tsx
│   │   ├── common/
│   │   │   └── ...
│   │   └── forms/
│   │       └── ...
│   ├── pages/
│   │   ├── LoginPage.tsx
│   │   ├── RegisterPage.tsx
│   │   ├── VerifyOTPPage.tsx
│   │   ├── HomePage.tsx
│   │   ├── DashboardPage.tsx
│   │   ├── CreateEditPostPage.tsx
│   │   ├── BlogPage.tsx
│   │   ├── PostDetailPage.tsx
│   │   └── AdminDashboard.tsx
│   ├── services/
│   │   ├── api.ts              # Axios instance with interceptors
│   │   ├── authService.ts      # Auth endpoints
│   │   ├── postService.ts      # Blog post CRUD
│   │   ├── mediaService.ts     # File uploads
│   │   ├── interactionService.ts # Comments/Likes
│   │   ├── notificationService.ts # Notifications & WebSocket
│   │   ├── reportService.ts    # Report creation
│   │   └── adminService.ts     # Admin operations
│   ├── store/
│   │   └── authStore.ts        # Zustand auth store
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   └── useApi.ts
│   ├── types/
│   │   ├── auth.ts
│   │   ├── post.ts
│   │   ├── interaction.ts
│   │   ├── notification.ts
│   │   └── report.ts
│   ├── utils/
│   │   ├── formatting.ts       # Date/text formatting
│   │   ├── validation.ts       # Form validation
│   │   └── toast.ts            # Toast notifications
│   ├── App.tsx                 # Main app with routing
│   ├── main.tsx                # React DOM entry
│   └── index.css               # Global styles + Tailwind
├── public/
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── vite.config.ts
├── package.json
└── README.md
```

## 🔐 Authentication Flow

1. **Registration**
   ```
   Register → Submit email/password → Backend creates user → OTP sent → VerifyOTP page
   ```

2. **Login**
   ```
   Login → Submit credentials → Backend validates → Return JWT token → Store in localStorage
   ```

3. **Protected Routes**
   ```
   Request → Check localStorage token → Add to Authorization header → Interceptor validates
   If 401 → Logout → Redirect to /login
   ```

## 🔌 API Integration

### Base Configuration
```typescript
// Automatic token injection
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Automatic 401 handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
```

### Available Endpoints

#### Authentication
- `POST /auth/register` - User registration
- `POST /auth/verify-otp` - Email verification
- `POST /auth/login` - User login
- `POST /auth/logout` - User logout
- `POST /auth/forgot-password` - Initiate password reset
- `POST /auth/reset-password` - Complete password reset
- `POST /auth/google` - Google OAuth login
- `POST /auth/refresh` - Refresh access token

#### Posts
- `POST /posts` - Create new post
- `GET /posts/published` - List published posts
- `GET /posts/my-published` - My published posts
- `GET /posts/my-drafts` - My draft posts
- `GET /posts/{id}` - Get post details
- `PUT /posts/{id}` - Update post
- `DELETE /posts/{id}` - Delete post
- `PATCH /posts/{id}/publish` - Publish post

#### Media
- `POST /media` - Upload media file
- `GET /media/post/{postId}` - Get post media
- `PUT /media/{mediaId}` - Update media
- `DELETE /media/{mediaId}` - Delete media

#### Interactions
- `POST /interactions/posts/{postId}/comments` - Add comment
- `GET /interactions/posts/{postId}/comments` - Get comments
- `DELETE /interactions/comments/{commentId}` - Delete comment
- `POST /interactions/likes/toggle` - Toggle like

#### Notifications
- `WS /notifications/ws/{userId}` - WebSocket connection
- `GET /notifications` - Fetch notifications
- `PATCH /notifications/{id}/read` - Mark as read
- `POST /notifications/read-all` - Mark all as read

#### Reports
- `POST /report` - Create report
- `GET /report/report-status` - Get my reports

#### Admin
- `GET /admin/authors` - List authors
- `GET /admin/posts` - List all posts
- `GET /admin/drafts` - List draft posts
- `GET /admin/audit-logs` - Audit logs
- `GET /admin/reports` - List reports
- `POST /admin/reports/{id}/review` - Review report
- `GET /admin/analytics` - Platform analytics

## 📝 Environment Variables

Create `.env` file:
```env
VITE_BASE_URL=http://127.0.0.1:8000
VITE_GOOGLE_CLIENT_ID=your_google_client_id
```

## 🚀 Getting Started

### Installation
```bash
cd Frontend2
npm install
```

### Development
```bash
npm run dev
```
Access at `http://localhost:5173`

### Build
```bash
npm run build
```

### Lint
```bash
npm run lint
```

## 🎨 Styling System

### Tailwind CSS Classes
- **Colors**: Use Tailwind's default palette extended with primary/secondary
- **Spacing**: Use Tailwind's spacing scale (p-4, m-2, etc.)
- **Responsive**: Use breakpoints (sm, md, lg, xl)

### Custom Components
```css
.btn-primary
.btn-secondary
.btn-danger
.input-base
.card
.badge-primary
.badge-success
.badge-danger
```

## 🔄 State Management with Zustand

### Auth Store
```typescript
useAuthStore((state) => ({
  user,           // Current user object
  token,          // JWT token
  isAuthenticated, // Boolean flag
  register,       // Register function
  login,          // Login function
  logout,         // Logout function
  setToken,       // Set token manually
  setUser,        // Set user manually
}))
```

## 🛡️ Security Features

- **JWT Token Storage** - Secure token management
- **CORS Enabled** - Cross-origin requests configured
- **Input Validation** - Client-side validation for forms
- **Password Requirements** - Min 8 chars, 1 uppercase, 1 number
- **Protected Routes** - Role-based access control
- **Automatic Logout** - 401 responses trigger logout
- **XSS Prevention** - React's built-in XSS protection

## 🧪 Testing Integration

### Unit Tests
Place tests in `__tests__` folders or use `.test.ts`/`.test.tsx` suffix

### E2E Tests
Can be configured with Playwright or Cypress

## 🚨 Error Handling

### API Errors
```typescript
try {
  await postService.createPost(data);
} catch (err: any) {
  showError(err.response?.data?.error?.message || 'Failed to create post');
}
```

### Form Validation
```typescript
const errors = validateForm();
if (errors.length > 0) {
  showError('Please fix the following errors:' + errors.join(', '));
}
```

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 1024px (md, lg)
- **Desktop**: > 1024px (xl, 2xl)

## 🎯 Performance Optimizations

- **Code Splitting** - Vite automatic chunking
- **Lazy Loading** - React.lazy() for routes
- **Image Optimization** - WebP support
- **Caching** - HTTP caching headers
- **Bundle Size** - Tree shaking enabled

## 📚 Component Examples

### Login Form
```tsx
const { email, password } = formData;
await login(email, password);
```

### Create Post
```tsx
const data: CreatePostData = {
  title: "My Post",
  content: "Content here",
  status: "draft"
};
await postService.createPost(data);
```

### Add Comment
```tsx
await interactionService.addComment(postId, "Great post!");
```

### Toggle Like
```tsx
await interactionService.toggleLike(postId);
```

## 🔔 WebSocket Notifications

```typescript
const ws = notificationService.connectWebSocket(userId, (data) => {
  console.log('New notification:', data);
  // Update UI
});

// Cleanup
ws.close();
```

## 🐛 Debugging

### Enable Verbose Logging
```typescript
// In services/api.ts
api.interceptors.request.use((config) => {
  console.log('Request:', config);
  return config;
});
```

### Check Store State
```typescript
useAuthStore.getState() // Returns current state
```

## 📖 Best Practices

1. **Always use async/await** for API calls
2. **Validate input** before submission
3. **Show loading states** during requests
4. **Handle errors gracefully** with user messages
5. **Use TypeScript types** for all data
6. **Keep components small** and focused
7. **Extract reusable hooks** for common logic
8. **Use Tailwind utilities** instead of custom CSS
9. **Check auth status** before protected routes
10. **Log errors** for debugging

## 🤝 Contributing

1. Follow TypeScript strict mode
2. Use meaningful commit messages
3. Add tests for new features
4. Update types when changing API contracts
5. Keep components under 200 lines
6. Document complex logic

## 📞 Support

For issues or questions, refer to the backend documentation or create an issue in the repository.

## 📄 License

© 2024 CMS. All rights reserved.

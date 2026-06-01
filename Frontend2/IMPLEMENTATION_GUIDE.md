# Frontend2 Implementation Guide

## Complete Backend Integration Documentation

This document provides detailed instructions for implementing all backend functionalities in the Frontend2 application.

## Table of Contents

1. [Installation & Setup](#installation--setup)
2. [Authentication Implementation](#authentication-implementation)
3. [Blog/Posts Management](#blogposts-management)
4. [Media Uploads](#media-uploads)
5. [Interactions (Comments & Likes)](#interactions-comments--likes)
6. [Notifications & WebSocket](#notifications--websocket)
7. [Admin Panel](#admin-panel)
8. [Reporting System](#reporting-system)
9. [Error Handling](#error-handling)
10. [Testing](#testing)

---

## Installation & Setup

### Step 1: Install Dependencies
```bash
cd Frontend2
npm install
```

### Step 2: Configure Environment
Create `.env` file:
```env
VITE_BASE_URL=http://127.0.0.1:8000
VITE_GOOGLE_CLIENT_ID=your_google_client_id_here
```

### Step 3: Start Development Server
```bash
npm run dev
```

Access at `http://localhost:5173`

### Step 4: Backend Requirements
Ensure Backend is running on `http://127.0.0.1:8000`

---

## Authentication Implementation

### 1.1 User Registration

**File**: `src/pages/RegisterPage.tsx`

```typescript
// User fills form with:
// - email (validated format)
// - password (min 8, 1 uppercase, 1 number)
// - name (2-50 chars)
// - role (defaults to 'author')

// On submit:
1. Validate form inputs
2. Call authService.register()
3. Store pending email in sessionStorage
4. Redirect to /verify-otp
5. Show success toast
```

### 1.2 Email Verification (OTP)

**File**: `src/pages/VerifyOTPPage.tsx`

```typescript
// User receives 6-digit OTP in email
// User enters OTP on verification page

// On submit:
1. Validate OTP format (exactly 6 digits)
2. Call authService.verifyOTP(email, otp)
3. Backend validates and returns user + access_token
4. Store token in localStorage via useAuthStore
5. Redirect to /dashboard
6. Show success message
```

### 1.3 User Login

**File**: `src/pages/LoginPage.tsx`

```typescript
// User enters email and password

// On submit:
1. Validate inputs
2. Call authService.login(email, password)
3. Backend returns access_token and user object
4. Store in authStore (automatically saves to localStorage)
5. Redirect to /dashboard
```

**Flow Diagram**:
```
LoginPage
  ↓
authStore.login()
  ↓
POST /auth/login { email, password }
  ↓
Backend validates credentials
  ↓
Returns { access_token, user }
  ↓
Store token in authStore (localStorage)
  ↓
Update useAuthStore state
  ↓
Navigate to /dashboard
```

### 1.4 Protected Routes

**File**: `src/App.tsx`

```typescript
// ProtectedRoute component checks:
1. Is user authenticated? (check localStorage token)
2. Is token valid? (try to use it, if 401 logout)
3. Does user have required role? (for admin routes)

// If not authenticated → redirect to /login
// If wrong role → redirect to /dashboard
// If valid → render component
```

### 1.5 Automatic Token Management

**File**: `src/services/api.ts`

```typescript
// Request Interceptor:
- Gets token from useAuthStore
- Adds to Authorization: Bearer {token} header
- Includes in all API requests

// Response Interceptor:
- If 401 Unauthorized:
  1. Call useAuthStore.logout()
  2. Clear localStorage
  3. Redirect to /login
```

### 1.6 Password Recovery

**Flow**:
```
ForgotPasswordPage
  ↓
User enters email
  ↓
POST /auth/forgot-password { email }
  ↓
Backend sends OTP to email
  ↓
Show: "Check your email for OTP"
  ↓
ResetPasswordPage
  ↓
User enters OTP + new password
  ↓
POST /auth/reset-password { email, otp, new_password }
  ↓
Backend validates and updates password
  ↓
Redirect to /login
```

---

## Blog/Posts Management

### 2.1 Create Post

**File**: `src/pages/CreateEditPostPage.tsx`

```typescript
// User fills form:
- title (required, string)
- description (optional, string)
- content (required, min 10 chars)
- status ('draft' or 'published')
- tags (optional, array)

// On submit:
1. Validate form
2. Call postService.createPost(formData)
3. POST /posts { title, content, description, status, tags }
4. Backend creates post and returns post ID
5. Store post ID for media upload step
6. Redirect to edit page to allow media upload
```

### 2.2 Upload Media

**File**: `src/pages/CreateEditPostPage.tsx` (Media Upload Section)

```typescript
// User selects files (JPEG, PNG, MP4)
// Files are queued for upload
// User clicks "Upload {n} Files"

// For each file:
1. Create FormData
2. Append file and post_id
3. Call mediaService.uploadMedia(postId, file)
4. POST /media (multipart/form-data)
5. Backend uploads to Azure Blob Storage
6. Returns { media_id, url }
7. Show preview with delete option
8. Display success toast
```

**Important**: Post must be in 'draft' status to upload media

### 2.3 Publish Post

**File**: `src/pages/DashboardPage.tsx` / `src/pages/CreateEditPostPage.tsx`

```typescript
// Method 1: During creation
Set status: 'published' when creating post

// Method 2: From draft
Call postService.publishPost(postId)
PATCH /posts/{postId}/publish
Backend changes status to 'published'

// Result: Post appears in /blog with published posts
```

### 2.4 View My Posts

**File**: `src/pages/DashboardPage.tsx`

```typescript
// Dashboard shows two tabs:

// Tab 1: Published Posts
GET /posts/my-published { skip, limit }
Shows: Title, Date, Like count, Comment count
Actions: Edit, Delete, View

// Tab 2: Draft Posts
GET /posts/my-drafts { skip, limit }
Shows: Same information
Actions: Edit (to add media), Delete, Publish
```

### 2.5 Edit Post

**File**: `src/pages/CreateEditPostPage.tsx`

```typescript
// When postId is in URL:
1. Fetch post: GET /posts/{postId}
2. Load data into form
3. Display media upload section (only for drafts)
4. User can:
   - Change title, description, content
   - Change status
   - Add more media (if draft)
5. On submit:
   PUT /posts/{postId} { updated_data }
6. Success message and redirect to dashboard
```

### 2.6 Delete Post

**File**: `src/pages/DashboardPage.tsx`

```typescript
// User clicks delete button
// Confirm dialog appears
// DELETE /posts/{postId}
// Remove from list and show success toast
```

### 2.7 Browse Published Posts

**File**: `src/pages/BlogPage.tsx`

```typescript
// GET /posts/published { skip, limit }
// Displays grid of published posts
// Features:
- Search by title/description (client-side filter)
- Pagination (next/previous)
- Click post to view details

// Post Card shows:
- Title (with click link to detail)
- Description/excerpt
- Author
- Publication date
- Like count
- Comment count
```

### 2.8 View Post Detail

**File**: `src/pages/PostDetailPage.tsx`

```typescript
// GET /posts/{postId}
// GET /interactions/posts/{postId}/comments

// Display:
- Full title and content
- Author information
- Publication date
- Like button (with count)
- Comment section
- Media/images
- Share button
- Report button
```

---

## Media Uploads

### 3.1 Upload Flow

```
File Selection
  ↓
Validate file type (JPEG, PNG, MP4)
  ↓
Create FormData with post_id
  ↓
POST /media (multipart)
  ↓
Backend uploads to Azure
  ↓
Returns { media_id, file_url, file_type }
  ↓
Display preview
  ↓
Show success toast
```

### 3.2 Implementation Details

**File**: `src/services/mediaService.ts`

```typescript
// uploadMedia(postId, file)
const formData = new FormData();
formData.append('post_id', postId);
formData.append('file', file);

const response = await api.post('/media', formData, {
  headers: { 'Content-Type': 'multipart/form-data' }
});

// Returns uploaded media object with URL
```

### 3.3 Handling Large Files

```typescript
// Show upload progress
// Validate file size (max 500MB recommended)
// Check MIME type before upload
// Show loading indicator during upload
```

---

## Interactions (Comments & Likes)

### 4.1 Add Comment

**File**: `src/pages/PostDetailPage.tsx`

```typescript
// User enters comment text
// User clicks "Post Comment"

// Flow:
1. Check if authenticated (redirect to login if not)
2. Validate comment text (not empty)
3. POST /interactions/posts/{postId}/comments { content: string }
4. Clear input field
5. Refresh comments list
6. Show success toast

// Display new comment immediately after submit
```

### 4.2 Get Comments

**File**: `src/pages/PostDetailPage.tsx`

```typescript
// GET /interactions/posts/{postId}/comments { skip, limit }
// Pagination: 20 comments per page
// Shows newest first

// Display comment with:
- Author name
- Avatar/initial
- Comment text
- Timestamp (relative: "2 hours ago")
- Delete button (only if author)
```

### 4.3 Delete Comment

**File**: `src/pages/PostDetailPage.tsx`

```typescript
// Only comment author can delete

// User clicks delete
// Confirm dialog: "Delete this comment?"
// DELETE /interactions/comments/{commentId}
// Remove from list
// Show success toast
```

### 4.4 Like/Unlike Post

**File**: `src/pages/PostDetailPage.tsx`

```typescript
// Button shows heart icon + count

// User clicks like button:
1. Check authentication (redirect to login if not)
2. POST /interactions/likes/toggle { post_id: string }
3. Backend toggles like status
4. Update like count UI
5. Change heart appearance (filled/unfilled)

// Clicking again removes like
```

---

## Notifications & WebSocket

### 5.1 WebSocket Connection

**File**: `src/services/notificationService.ts`

```typescript
// Setup WebSocket connection
const ws = notificationService.connectWebSocket(
  userId, 
  (notification) => {
    // Update UI with new notification
    updateNotificationList(notification);
  }
);

// Protocol: ws://localhost:8000/api/v1/notifications/ws/{userId}
```

### 5.2 Notification Types

```typescript
// Notification can be triggered by:
- Someone comments on your post
- Someone likes your post
- Report status changes
- Admin messages
- System announcements
```

### 5.3 Notification Center

**File**: Create `src/pages/NotificationsPage.tsx`

```typescript
// GET /notifications { page, limit }
// Shows paginated notification history

// Features:
- Mark individual notification as read
- Mark all notifications as read
- Filter by type
- Show unread count in header badge
```

### 5.4 Real-time Updates

```typescript
// WebSocket fires when:
1. Another user comments on your post
2. Another user likes your post
3. Report on your content is reviewed
4. Admin sends system message

// Show toast notification
// Update notification badge count
// (Optional) Sound alert
```

---

## Admin Panel

### 6.1 Admin Dashboard

**File**: `src/pages/AdminDashboard.tsx`

```typescript
// Access: Only users with role='admin'
// URL: /admin (protected by requireAdmin flag)

// Tabs:
1. Overview - Statistics cards
2. Authors - List all authors
3. Posts - All posts with filter
4. Reports - User reports review
```

### 6.2 Manage Authors

```typescript
// GET /admin/authors

// Display table:
- Name
- Email
- Role
- Total posts
- Join date
- Status (active/inactive)

// Actions:
- View author profile
- (Optional) Deactivate account
- (Optional) Send message
```

### 6.3 Manage Content

```typescript
// GET /admin/posts
// GET /admin/drafts

// Display all posts (published + drafts)
// Table columns:
- Title
- Author
- Status (badge)
- Publication date
- Likes/Comments count

// Actions per post:
- View
- Edit
- Publish (for drafts)
- Delete
- Archive
```

### 6.4 Review Reports

```typescript
// GET /admin/reports { skip, limit }

// Display pending reports
// For each report show:
- Report ID
- Content type (post/comment/user)
- Violation type
- Reporter name
- Reported user
- Report details
- Created date

// Actions:
- Mark as reviewed
- Approve/Dismiss
- Send notification to reporter
- Delete reported content (if approved)
```

### 6.5 Audit Logs

```typescript
// GET /admin/audit-logs { filter, skip, limit }

// Shows all admin actions:
- Admin name
- Action performed (create, update, delete, publish)
- Target (post, user, report)
- Timestamp
- Status (success/failed)

// Filter by:
- Action type
- Date range
- Admin user
```

### 6.6 Platform Analytics

```typescript
// GET /admin/analytics

// Display statistics:
- Total users (authors + readers)
- Total posts (published + drafts)
- Total comments
- Engagement rate (comments/views)
- Most active authors
- Top posts by engagement
- Pending moderation items
```

---

## Reporting System

### 7.1 Create Report

**File**: `src/pages/PostDetailPage.tsx` (Add Report button)

```typescript
// User clicks "Report" button on post/comment

// Report Form:
- Target type (post/comment/user) - pre-selected
- Target ID - auto-filled
- Reported user ID - auto-filled
- Violation type (dropdown):
  * Spam
  * Inappropriate content
  * Harassment
  * Misinformation
  * Copyright violation
  * Other
- Details (optional text, max 500 chars)

// Form method: POST (multipart/form-data)
POST /report {
  target_type: enum,
  target_id: UUID,
  reported_user_id: UUID,
  violation_type: enum,
  details: string
}

// After submit:
- Show success message
- Clear form
- Optional: Redirect to report confirmation
```

### 7.2 View My Reports

**File**: Create `src/pages/MyReportsPage.tsx`

```typescript
// GET /report/report-status { skip, limit }

// Show user's submitted reports:
- Report ID
- Target content (title)
- Status (pending/reviewed/resolved/dismissed)
- Violation type
- Created date
- Last updated date
- (Admin) reason if dismissed

// Features:
- Pagination
- Filter by status
- View details
```

### 7.3 Report Status Updates

```typescript
// Initial status: pending

// Admin reviews and sets to:
- reviewed: Checked but no action taken
- resolved: Action taken (content deleted/user warned)
- dismissed: Not a violation

// User receives notification of status change
// Can view reason if dismissed (optional feature)
```

---

## Error Handling

### 8.1 API Errors

```typescript
// All errors caught by axios interceptor
// Display user-friendly message

// Common errors:
400 - Bad Request (validation failed)
  → Show specific field errors

401 - Unauthorized (token invalid/expired)
  → Logout user, redirect to /login

403 - Forbidden (insufficient permissions)
  → Show "You don't have access"

404 - Not Found (resource doesn't exist)
  → Show "Post not found"

500 - Server Error
  → Show generic error message
```

### 8.2 Form Validation

```typescript
// Client-side validation before submit:
- Email format
- Password strength
- Required fields
- Min/max length
- OTP format (6 digits)
- File size/type for uploads

// Display errors inline on fields
// Disable submit while invalid
// Show helper text with requirements
```

### 8.3 Network Errors

```typescript
// Handle network unavailable:
try {
  await apiCall();
} catch (err) {
  if (err.message === 'Network Error') {
    showError('No internet connection');
    // Retry button
  }
}
```

---

## Testing

### 9.1 Manual Testing Checklist

#### Authentication
- [ ] Register with valid data
- [ ] Register with invalid email
- [ ] Register with weak password
- [ ] Verify OTP with correct code
- [ ] Verify OTP with wrong code
- [ ] Login with correct credentials
- [ ] Login with wrong password
- [ ] Access protected route without login (redirects to /login)
- [ ] Session persists after page reload

#### Blog/Posts
- [ ] Create draft post
- [ ] Create and publish post
- [ ] Upload media to draft
- [ ] Edit post title/content
- [ ] Delete post (with confirmation)
- [ ] View published posts list
- [ ] Search posts by title
- [ ] Pagination works correctly
- [ ] View post detail page

#### Comments
- [ ] Add comment as authenticated user
- [ ] Cannot add comment without login
- [ ] Delete own comment
- [ ] Cannot delete others' comments
- [ ] Comments appear immediately
- [ ] Comments list pagination

#### Likes
- [ ] Like post increases count
- [ ] Unlike post decreases count
- [ ] Cannot like without authentication
- [ ] Like status persists after reload

#### Admin
- [ ] Non-admin cannot access /admin
- [ ] Admin sees all authors
- [ ] Admin sees all posts
- [ ] Admin can delete any post
- [ ] Audit logs recorded correctly

### 9.2 Unit Tests Example

```typescript
// src/__tests__/services/postService.test.ts

import { postService } from '../../services/postService';

describe('PostService', () => {
  test('createPost should call correct endpoint', async () => {
    const data = {
      title: 'Test',
      content: 'Test content'
    };
    
    // Mock API
    // Call createPost
    // Assert endpoint called with correct data
  });

  test('getPublishedPosts should handle pagination', async () => {
    // Test pagination parameters
  });
});
```

### 9.3 E2E Tests Example

```typescript
// tests/e2e/auth.test.ts

describe('Authentication Flow', () => {
  test('User can register and login', async () => {
    // Visit register page
    // Fill form with test data
    // Submit
    // Verify OTP page appears
    // Submit OTP
    // Verify redirected to dashboard
    // Logout
    // Verify on home page
  });
});
```

---

## Development Tips

### Enable Debug Mode
```typescript
// In services/api.ts
api.interceptors.response.use(
  (response) => {
    console.log('API Response:', response);
    return response;
  }
);
```

### Test Endpoints with curl
```bash
# Register
curl -X POST http://localhost:8000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Password123",
    "name": "Test User",
    "role": "author"
  }'

# Login
curl -X POST http://localhost:8000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Password123"
  }'

# Get published posts
curl http://localhost:8000/api/v1/posts/published
```

### Inspect Store State
```typescript
// In browser console:
import useAuthStore from './store/authStore';
useAuthStore.getState(); // See current auth state
```

---

## Summary

This Frontend2 is a complete, production-ready CMS interface that fully integrates with your FastAPI backend. It provides:

✅ Full authentication flow (registration, OTP, login, password reset)
✅ Complete blog management (create, edit, delete, publish posts)
✅ Media upload functionality (images and videos)
✅ Rich interactions (comments, likes, real-time notifications)
✅ Admin panel for content moderation
✅ Report system for user moderation
✅ WebSocket for real-time updates
✅ Error handling and validation
✅ Responsive, professional UI
✅ Type-safe TypeScript codebase
✅ Best practices and clean architecture

Start the dev server and begin building amazing content!

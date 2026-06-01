# Frontend2 Architecture & Flow Diagrams

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSER                            │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │              FRONTEND2 (React + TypeScript)             │  │
│  │                                                         │  │
│  │  ┌──────────────┐         ┌──────────────────────┐     │  │
│  │  │   Pages      │         │   Components         │     │  │
│  │  │  - Login     │         │  - Header            │     │  │
│  │  │  - Register  │         │  - Form Inputs       │     │  │
│  │  │  - Dashboard │         │  - Post Cards        │     │  │
│  │  │  - Blog      │         │  - Comments          │     │  │
│  │  │  - Admin     │         │  - Notifications     │     │  │
│  │  └──────────────┘         └──────────────────────┘     │  │
│  │                                                         │  │
│  │  ┌──────────────┐         ┌──────────────────────┐     │  │
│  │  │   Services   │         │   Hooks              │     │  │
│  │  │  - auth      │         │  - useAuth           │     │  │
│  │  │  - post      │         │  - useApi            │     │  │
│  │  │  - media     │         │  - useForm           │     │  │
│  │  │  - admin     │         │  - useDebounce       │     │  │
│  │  └──────────────┘         └──────────────────────┘     │  │
│  │                                                         │  │
│  │  ┌──────────────┐         ┌──────────────────────┐     │  │
│  │  │   Store      │         │   Utils              │     │  │
│  │  │  - authStore │         │  - Formatting        │     │  │
│  │  │ (Zustand)    │         │  - Validation        │     │  │
│  │  │              │         │  - Helpers           │     │  │
│  │  └──────────────┘         └──────────────────────┘     │  │
│  │                                                         │  │
│  │              ┌──────────────────────┐                  │  │
│  │              │   HTTP Client        │                  │  │
│  │              │ (Axios + Interceptor)│                  │  │
│  │              └──────────────────────┘                  │  │
│  │                      ↕ (REST)                          │  │
│  │                    ↕ (WebSocket)                       │  │
│  └─────────────────────────────────────────────────────────┘  │
│                          ↕↕↕                                  │
└─────────────────────────────────────────────────────────────────┘
                           ↓↓↓
┌─────────────────────────────────────────────────────────────────┐
│                     BACKEND API (FastAPI)                       │
│                    Port: 8000                                   │
│                                                                 │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐  ┌──────────┐ │
│  │   Auth     │  │   Posts    │  │   Media    │  │  Admin   │ │
│  │ Endpoints  │  │ Endpoints  │  │ Endpoints  │  │Endpoints │ │
│  └────────────┘  └────────────┘  └────────────┘  └──────────┘ │
│                                                                 │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐                │
│  │ Interaction│  │Notification│  │  Reports   │                │
│  │ Endpoints  │  │ Endpoints  │  │ Endpoints  │                │
│  └────────────┘  └────────────┘  └────────────┘                │
│        ↕                ↕  (WebSocket)                          │
└─────────────────────────────────────────────────────────────────┘
                    ↓↓↓
        ┌─────────────────────────┐
        │   Database (SQLite)     │
        │   - Users               │
        │   - Posts               │
        │   - Comments            │
        │   - Likes               │
        │   - Notifications       │
        │   - Reports             │
        └─────────────────────────┘

        ┌─────────────────────────┐
        │   Azure Blob Storage    │
        │   (Media Files)         │
        └─────────────────────────┘
```

---

## Authentication Flow

```
┌──────────────────────────────────────────────────────────────────┐
│                    REGISTRATION FLOW                             │
└──────────────────────────────────────────────────────────────────┘

User              Frontend            Backend          Email Service
 │                   │                  │                   │
 ├─ Click Register──→│                  │                   │
 │                   │                  │                   │
 │                   ├─ POST /register──→│                   │
 │                   │                  │                   │
 │                   │                  ├─ Validate email──→│
 │                   │                  │                   │
 │                   │                  │←─ Send OTP───────│
 │                   │                  │                   │
 │                   │←─ Success ───────│                   │
 │                   │                  │                   │
 │ Store email       │                  │                   │
 │ in sessionStorage │                  │                   │
 │                   │                  │                   │
 └─ Navigate to Verify OTP Page ────────────────────────────┘


┌──────────────────────────────────────────────────────────────────┐
│                    EMAIL VERIFICATION FLOW                       │
└──────────────────────────────────────────────────────────────────┘

User              Frontend            Backend           Database
 │                   │                  │                   │
 ├─ Enter OTP ──────→│                  │                   │
 │                   │                  │                   │
 │                   ├─ POST /verify-otp─→│                   │
 │                   │                  │                   │
 │                   │                  ├─ Validate OTP──→│
 │                   │                  │                   │
 │                   │                  │←─ OTP valid ───│
 │                   │                  │                   │
 │                   │                  ├─ Create user ──→│
 │                   │                  │                   │
 │                   │←─ Token + User ──│                   │
 │                   │                  │                   │
 │ Store token in    │                  │                   │
 │ localStorage      │                  │                   │
 │                   │                  │                   │
 └─ Navigate to Dashboard ──────────────────────────────────┘


┌──────────────────────────────────────────────────────────────────┐
│                      LOGIN FLOW                                  │
└──────────────────────────────────────────────────────────────────┘

User              Frontend            Backend           Database
 │                   │                  │                   │
 ├─ Enter Creds ────→│                  │                   │
 │                   │                  │                   │
 │                   ├─ POST /login ────→│                   │
 │                   │                  │                   │
 │                   │                  ├─ Find user ───→│
 │                   │                  │                   │
 │                   │                  │←─ User data ───│
 │                   │                  │                   │
 │                   │                  ├─ Verify pwd ──→│
 │                   │                  │                   │
 │                   │                  ├─ Create JWT ───→│
 │                   │                  │                   │
 │                   │←─ Token + User ──│                   │
 │                   │                  │                   │
 │ Store token in    │                  │                   │
 │ localStorage      │                  │                   │
 │                   │                  │                   │
 └─ Navigate to Dashboard ──────────────────────────────────┘


┌──────────────────────────────────────────────────────────────────┐
│                  API REQUEST WITH TOKEN                          │
└──────────────────────────────────────────────────────────────────┘

Frontend                    Axios Interceptor          Backend
   │                              │                        │
   ├─ Make API Request ──────────→│                        │
   │                              │                        │
   │                              ├─ Get token from store  │
   │                              │                        │
   │                              ├─ Add Authorization:    │
   │                              │  Bearer {token}        │
   │                              │                        │
   │                              ├─ Send request ────────→│
   │                              │                        │
   │                              │←─ Response ───────────│
   │                              │                        │
   │                         Check status code:           │
   │                         - 200: Success              │
   │                         - 401: Invalid token ──→
   │                                   Logout user
   │                                   Redirect to /login
   │                              │                        │
   │←─ Response ────────────────│                        │
   │                              │                        │
```

---

## Blog Post Management Flow

```
┌──────────────────────────────────────────────────────────────────┐
│                  CREATE & PUBLISH FLOW                           │
└──────────────────────────────────────────────────────────────────┘

User              Frontend          Backend          Database
 │                   │                 │                │
 ├─ Click "New Post"→│                 │                │
 │                   │                 │                │
 ├─ Fill Form      →│                 │                │
 │  - Title         │                 │                │
 │  - Content       │                 │                │
 │  - Description   │                 │                │
 │                   │                 │                │
 ├─ Click "Create" →│                 │                │
 │                   │                 │                │
 │                   ├─ POST /posts ───→│                │
 │                   │ {title, content} │                │
 │                   │                 ├─ Create post ─→│
 │                   │                 │                │
 │                   │←─ {post_id} ────│                │
 │                   │                 │                │
 │ ┌─── Media Upload Section ────────────────────┐      │
 │ │ ├─ Select files (JPG, PNG, MP4)              │      │
 │ │ │                                            │      │
 │ │ ├─ Click "Upload"                            │      │
 │ │ │                                            │      │
 │ │ │                                            │      │
 │ │ │     ├─ POST /media (multipart) ───→│       │      │
 │ │ │     │ {post_id, file}              │       │      │
 │ │ │     │                              │       │      │
 │ │ │     │  Upload to Azure Blob Storage│       │      │
 │ │ │     │                              │       │      │
 │ │ │     │←─ {media_id, file_url} ──│       │      │
 │ │ │                                            │      │
 │ │ └── Preview image with delete option ──────│      │
 │ └────────────────────────────────────────────┘      │
 │                   │                 │                │
 ├─ Change status   →│                 │                │
 │  to "Published"   │                 │                │
 │                   │                 │                │
 ├─ Click "Update" →│                 │                │
 │                   │                 │                │
 │                   ├─ PUT /posts/{id}─→│              │
 │                   │                 ├─ Update post ─→│
 │                   │                 │                │
 │                   │←─ Success ──────│                │
 │                   │                 │                │
 └─ Post now appears in /blog ────────────────────────┘


┌──────────────────────────────────────────────────────────────────┐
│              BROWSE & VIEW POSTS FLOW                            │
└──────────────────────────────────────────────────────────────────┘

User              Frontend          Backend          Database
 │                   │                 │                │
 ├─ Navigate to    →│                 │                │
 │  /blog           │                 │                │
 │                   │                 │                │
 │                   ├─ GET /posts/published ───→│      │
 │                   │ {skip: 0, limit: 10}      │      │
 │                   │                 │                │
 │                   │                 ├─ Query posts ─→│
 │                   │                 │                │
 │                   │                 │←─ Post list ──│
 │                   │                 │                │
 │                   │←─ Display grid ─│                │
 │                   │                 │                │
 ├─ Click post    →│                 │                │
 │  to view        │                 │                │
 │                   │                 │                │
 │                   ├─ GET /posts/{id} ────────→│     │
 │                   │                 │                │
 │                   ├─ GET /interactions/       │      │
 │                   │    posts/{id}/comments ──→│     │
 │                   │                 │                │
 │                   │                 │←─ Post data ──│
 │                   │                 │                │
 │                   │←─ Display post detail     │      │
 │                   │                 │                │
 │ ┌─ Interactions ─────────────────────┐              │
 │ │  ├─ Like button                     │              │
 │ │  │  └─ POST /interactions/likes/toggle             │
 │ │  │                                  │              │
 │ │  ├─ Comment box                    │              │
 │ │  │  └─ POST /interactions/posts/{id}/comments    │
 │ │  │                                  │              │
 │ │  ├─ Comments list                  │              │
 │ │  │  ├─ Display all comments        │              │
 │ │  │  └─ Delete own comments         │              │
 │ │  │     DELETE /interactions/comments/{id}       │
 │ │  │                                  │              │
 │ │  └─ Report button                  │              │
 │ │     └─ POST /report                 │              │
 │ └────────────────────────────────────┘              │
 │                   │                 │                │
```

---

## Real-time Notification Flow

```
┌──────────────────────────────────────────────────────────────────┐
│              WEBSOCKET NOTIFICATION FLOW                         │
└──────────────────────────────────────────────────────────────────┘

User A (Post Author)    WebSocket    Backend    User B (Commenter)
        │                   │           │              │
        │                   ├─────────Connection──────│
        │                   │           │              │
        │                   │     Connected & listening│
        │                   │           │              │
        │                   │           │              │
User B performs action (comments on User A's post):
        │                   │           │              │
        │                   │           │←─ Comment ───│
        │                   │           │              │
        │                   │   ┌─ Emit notification   │
        │                   │   │ {type: 'comment',    │
        │                   │   │  post_id: '...',     │
        │                   │   │  user: 'User B',     │
        │                   │   │  message: '...'}     │
        │                   │   │                      │
        │←─────────Notification message──────────────→│
        │                   │           │              │
        │ Show toast:       │           │              │
        │ "User B commented"│           │              │
        │                   │           │              │
        │ Update UI:        │           │              │
        │ - Add comment     │           │              │
        │ - Increment count │           │              │
        │                   │           │              │
        └────────────────────────────────────────────┘


WebSocket Events that trigger:
├─ comment_created    → Someone comments on your post
├─ post_liked         → Someone likes your post
├─ report_status      → Your report status changed
├─ post_published     → (Optional) Author published
└─ system_message     → Admin announcements
```

---

## State Management Flow (Zustand)

```
┌────────────────────────────────────────────────────────────────┐
│              ZUSTAND AUTH STORE STATE FLOW                     │
└────────────────────────────────────────────────────────────────┘

Initial State:
┌────────────────────────┐
│   authStore            │
│ ┌────────────────────┐ │
│ │ user: null         │ │
│ │ token: null        │ │
│ │ isAuthenticated: ✗ │ │
│ │ isLoading: ✗       │ │
│ └────────────────────┘ │
└────────────────────────┘
        ↓
User Registers
        ↓
     register()
        ↓
Call: authService.register(email, password, name)
        ↓
POST /auth/register
        ↓
Backend validates & sends OTP
        ↓
Return: { success: true }
        ↓
Frontend: Store email in sessionStorage
        ↓
State: Still { user: null, token: null, isAuthenticated: ✗ }
        ↓
User Verifies OTP
        ↓
     verifyOTP()
        ↓
Call: authService.verifyOTP(email, otp)
        ↓
POST /auth/verify-otp
        ↓
Backend validates OTP, creates JWT
        ↓
Return: { access_token, user: {...} }
        ↓
setToken(access_token)  →  localStorage.setItem('authToken', token)
setUser(user)           →  Update user state
        ↓
┌────────────────────────┐
│   authStore (Updated)  │
│ ┌────────────────────┐ │
│ │ user: {...}        │ │
│ │ token: "jwt..."    │ │
│ │ isAuthenticated: ✓ │ │
│ │ isLoading: ✗       │ │
│ └────────────────────┘ │
└────────────────────────┘
        ↓
useAuth() hook reads from store
        ↓
Components update with user info
        ↓
Protected routes grant access
```

---

## API Interceptor Flow

```
┌────────────────────────────────────────────────────────────────┐
│           AXIOS INTERCEPTOR FLOW                              │
└────────────────────────────────────────────────────────────────┘

Component makes API call:
   postService.createPost(data)
            ↓
   api.post('/posts', data)
            ↓
   ┌─ REQUEST INTERCEPTOR ──────────────────────┐
   │ 1. Get token from useAuthStore             │
   │    token = useAuthStore.getState().token   │
   │                                            │
   │ 2. Add to Authorization header             │
   │    headers.Authorization = `Bearer ${token}`
   │                                            │
   │ 3. Return modified config                  │
   └────────────────────────────────────────────┘
            ↓
   Network Request
   POST /posts HTTP/1.1
   Authorization: Bearer eyJhbGc...
   Content-Type: application/json
            ↓
   Backend processes request
            ↓
   Response received
            ↓
   ┌─ RESPONSE INTERCEPTOR ─────────────────────┐
   │ 1. Check response status                   │
   │                                            │
   │ 2. If 200-299: Return response data        │
   │                                            │
   │ 3. If 401 (Unauthorized):                 │
   │    ├─ useAuthStore.logout()                │
   │    ├─ localStorage.removeItem('authToken')│
   │    ├─ window.location.href = '/login'     │
   │    └─ throw error                          │
   │                                            │
   │ 4. If other error: throw error             │
   └────────────────────────────────────────────┘
            ↓
   Component's try/catch handles result
   or
   Shows error toast to user
```

---

## Data Flow Summary

```
User Interaction
        ↓
Component Handler
        ↓
Service Call (postService, authService, etc)
        ↓
Axios Instance
        ↓
Request Interceptor (Add token)
        ↓
Backend API
        ↓
Database / External Service (Azure Blob)
        ↓
Backend Response
        ↓
Response Interceptor (Check auth)
        ↓
Service processes data
        ↓
Component receives data
        ↓
Update Zustand store (if needed)
        ↓
Component re-renders
        ↓
User sees update
```

---

## Component Hierarchy

```
App.tsx
├── Header
│   ├── Navigation Links
│   ├── User Menu
│   └── Notifications Badge
│
├── Routes
│   ├── Public Routes
│   │   ├── HomePage
│   │   ├── LoginPage
│   │   │   ├── LoginForm
│   │   │   └── Link to Register
│   │   ├── RegisterPage
│   │   │   ├── RegistrationForm
│   │   │   └── Link to Login
│   │   ├── VerifyOTPPage
│   │   │   └── OTPInput
│   │   ├── BlogPage
│   │   │   ├── SearchBar
│   │   │   ├── PostGrid
│   │   │   │   └── PostCard (multiple)
│   │   │   └── Pagination
│   │   └── PostDetailPage
│   │       ├── PostHeader
│   │       ├── PostContent
│   │       ├── Actions (Like, Share, Report)
│   │       └── CommentsSection
│   │           ├── CommentForm (if auth)
│   │           └── CommentList
│   │               └── CommentItem (multiple)
│   │
│   ├── Protected Routes (User)
│   │   ├── DashboardPage
│   │   │   ├── TabsNav (Published/Drafts)
│   │   │   └── PostsList
│   │   │       └── PostItem (with Edit/Delete)
│   │   └── CreateEditPostPage
│   │       ├── PostForm
│   │       │   ├── TitleInput
│   │       │   ├── ContentEditor
│   │       │   └── StatusSelector
│   │       └── MediaUploadSection
│   │           ├── FileInput
│   │           ├── PreviewGallery
│   │           └── UploadButton
│   │
│   └── Protected Routes (Admin)
│       └── AdminDashboard
│           ├── StatsCards
│           ├── TabsNav (Overview/Authors/Posts/Reports)
│           └── DataTables
│               ├── AuthorsTable
│               ├── PostsTable
│               └── ReportsTable
│
└── Notifications (Toast)
```

---

**End of Architecture Documentation**

All flows are illustrated showing how data flows through the system from user interaction to backend and back.

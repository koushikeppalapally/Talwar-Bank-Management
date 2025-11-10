# 📊 System Architecture & Overview

## 🏗️ System Architecture Diagram

```
┌──────────────────────────────────────────────────────────────────┐
│                        TALWAR BANK SYSTEM                        │
└──────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│ PRESENTATION LAYER (React Frontend)                           │
├────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │ ROUTING LAYER                                           │  │
│  ├─ / (LandingPage)                                        │  │
│  ├─ /login (Login)                                         │  │
│  ├─ /register (Register)                                   │  │
│  ├─ /admin/dashboard → ProtectedRoute → AdminDashboard    │  │
│  ├─ /admin/requests → ProtectedRoute → AdminRequests      │  │
│  ├─ /admin/profile → ProtectedRoute → AdminProfile        │  │
│  ├─ /manager/dashboard → ProtectedRoute → ManagerDash     │  │
│  └─ /manager/* → ProtectedRoute → ManagerPages            │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌──────────────────┐  ┌──────────────────┐                   │
│  │   ADMIN PAGES    │  │  MANAGER PAGES   │                   │
│  ├──────────────────┤  ├──────────────────┤                   │
│  │ Dashboard        │  │ Dashboard        │                   │
│  │ Access Requests  │  │ Branches         │                   │
│  │ Profile          │  │ Services         │                   │
│  │ Managers         │  │ Customers        │                   │
│  │ Branches         │  │ Transactions     │                   │
│  │ Reports          │  │ Reports          │                   │
│  │ Settings         │  │ Profile          │                   │
│  └──────────────────┘  └──────────────────┘                   │
│                                                                 │
│  ┌────────────────────────────────────────────────────────┐   │
│  │ SHARED COMPONENTS                                      │   │
│  ├─ AdminHeader / ManagerHeader                           │   │
│  ├─ AdminSidebar / ManagerSidebar                         │   │
│  ├─ ProtectedRoute                                        │   │
│  └─ (Others as needed)                                    │   │
│  └────────────────────────────────────────────────────────┘   │
└────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│ SERVICE LAYER (API Handler)                                   │
├────────────────────────────────────────────────────────────────┤
│                                                                 │
│  API.js (API Handler Module)                                   │
│  ├─ User Authentication                                        │
│  │  ├─ login()          → Validates credentials              │
│  │  ├─ register()       → Creates new user (Pending)          │
│  │  ├─ logout()         → Clears session                      │
│  │  └─ isAuthenticated()→ Checks auth status                  │
│  │                                                              │
│  ├─ User Management                                            │
│  │  ├─ getCurrentUser()     → Returns logged-in user          │
│  │  ├─ updateUserProfile() → Updates user data               │
│  │  └─ getUserBranches()   → Gets user's branches            │
│  │                                                              │
│  ├─ Data Retrieval                                             │
│  │  ├─ getBranches()       → All branches                     │
│  │  ├─ getServices()       → Available services              │
│  │  ├─ getUtilities()      → System utilities                │
│  │  └─ getBranchStatistics()→ Branch metrics                 │
│  │                                                              │
│  └─ Initialization                                             │
│     └─ initializeData()  → Loads default data                 │
│                                                                 │
└────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│ DATA LAYER (Browser localStorage)                             │
├────────────────────────────────────────────────────────────────┤
│                                                                 │
│  localStorage Keys:                                            │
│  ├─ users[]              → All user accounts                  │
│  ├─ branches[]           → Bank branches                      │
│  ├─ services[]           → Bank services                      │
│  ├─ utilities[]          → System utilities                   │
│  ├─ currentUser{}        → Logged-in user object              │
│  ├─ authToken            → Session token                      │
│  └─ rememberEmail        → (Optional) saved email             │
│                                                                 │
└────────────────────────────────────────────────────────────────┘
```

---

## 👥 User Role Hierarchy & Permissions

```
┌─────────────────────────────────────────────────────────────────┐
│                      USER ROLE HIERARCHY                        │
├─────────────────────────────────────────────────────────────────┤

1. ADMIN (Superior - Full Access)
   ├─ Authentication
   │  └─ Can login with admin credentials
   │
   ├─ Dashboard Access
   │  └─ /admin/dashboard (system-wide statistics)
   │
   ├─ Approval Workflow
   │  ├─ View all pending registration requests
   │  ├─ Approve users → Promote to Manager
   │  └─ Reject users → Mark as Rejected
   │
   ├─ User Management
   │  ├─ View all managers
   │  ├─ Manage manager accounts
   │  ├─ Assign branches to managers
   │  └─ View user activity logs
   │
   ├─ Branch Management
   │  ├─ View all branches
   │  ├─ Create new branches
   │  ├─ Modify branch settings
   │  └─ Monitor branch performance
   │
   ├─ System Settings
   │  ├─ Configure system parameters
   │  ├─ Manage security settings
   │  ├─ View system logs
   │  └─ Manage backups
   │
   └─ Reporting
      └─ Access all system reports

2. MANAGER (Authorized - Branch Access)
   ├─ Authentication
   │  └─ Can login after admin approval
   │
   ├─ Dashboard Access
   │  ├─ /manager/dashboard (branch statistics)
   │  └─ Only data from assigned branches
   │
   ├─ Branch Operations
   │  ├─ View assigned branches
   │  ├─ Manage branch staff
   │  ├─ Process transactions
   │  └─ Handle customer accounts
   │
   ├─ Services
   │  ├─ Account opening
   │  ├─ Loan management
   │  ├─ Deposits/Withdrawals
   │  └─ Fund transfers
   │
   ├─ Customer Management
   │  ├─ View customers
   │  ├─ Create new customers
   │  ├─ Update customer info
   │  └─ View transaction history
   │
   ├─ Reporting
   │  ├─ Generate branch reports
   │  ├─ View performance metrics
   │  └─ Export transaction details
   │
   └─ Limitations
      ├─ Cannot approve other users
      ├─ Cannot access other branches
      ├─ Cannot change system settings
      └─ Cannot manage admins

3. PENDING (Not Yet Approved)
   ├─ Cannot Login
   │  └─ Credentials valid but status is Pending
   │
   ├─ Status: Awaiting Admin Approval
   │  └─ Will receive email when approved
   │
   └─ After Approval
      └─ Role changes to Manager
      └─ Can then login

4. REJECTED
   ├─ Cannot Login
   │  └─ Request denied
   │
   └─ Action: Reapply with new registration
```

---

## 📊 Data Flow Diagram

```
USER REGISTRATION FLOW:
┌──────────────┐
│ Registration │
│ Form (/reg)  │
└──────┬───────┘
       │ Submit with:
       │ ├─ name, email, phone, password
       │ └─ agreeTerms: true
       │
       ▼
┌──────────────────────────────┐
│ API.register() validates     │
├──────────────────────────────┤
│ ✓ Check email not exists     │
│ ✓ Validate phone format      │
│ ✓ Check password strength    │
└──────┬───────────────────────┘
       │
       ▼
┌──────────────────────────────┐
│ Create User Object           │
├──────────────────────────────┤
│ {                            │
│   id: nextId,                │
│   email,                     │
│   password,                  │
│   name,                      │
│   phone,                     │
│   role: "Pending",           │
│   status: "Pending",         │
│   branchIds: [1]             │
│ }                            │
└──────┬───────────────────────┘
       │
       ▼
┌──────────────────────────────┐
│ Save to localStorage         │
│ localStorage.users[]         │
└──────┬───────────────────────┘
       │
       ▼
┌──────────────────────────────┐
│ Show Message to User         │
│ "Awaiting Admin Approval"    │
└──────────────────────────────┘
       │
       ▼
┌──────────────────────────────┐
│ ADMIN VIEWS REQUESTS         │
│ /admin/requests              │
└──────┬───────────────────────┘
       │
       ├──► APPROVE
       │    └─ role: "Manager"
       │    └─ status: "Approved"
       │    └─ Save & Update UI
       │
       └──► REJECT
            └─ status: "Rejected"
            └─ Save & Remove from list

       ▼
┌──────────────────────────────┐
│ USER CAN NOW LOGIN           │
│ Email + Password             │
└──────┬───────────────────────┘
       │
       ▼
┌──────────────────────────────┐
│ Login Page redirects to:     │
│                              │
│ If role === "Admin"          │
│   → /admin/dashboard         │
│                              │
│ If role === "Manager"        │
│   → /manager/dashboard       │
│                              │
│ If role === "Pending"        │
│   → Show error message       │
└──────────────────────────────┘
```

---

## 🎨 Component Tree

```
<App>
│
├─ <Router>
│  │
│  └─ <Routes>
│     │
│     ├─ <Route path="/">
│     │  └─ <LandingPage />
│     │
│     ├─ <Route path="/login">
│     │  └─ <Login />
│     │     └─ handleSubmit()
│     │        └─ Navigate based on role
│     │
│     ├─ <Route path="/register">
│     │  └─ <Register />
│     │     └─ API.register()
│     │
│     ├─ <Route path="/admin/dashboard">
│     │  └─ <ProtectedRoute>
│     │     └─ <AdminDashboard />
│     │        ├─ <AdminHeader>
│     │        ├─ <AdminSidebar>
│     │        └─ Main Content
│     │
│     ├─ <Route path="/admin/requests">
│     │  └─ <ProtectedRoute>
│     │     └─ <AdminAccessRequests />
│     │        ├─ <AdminHeader>
│     │        ├─ <AdminSidebar>
│     │        └─ Request List
│     │
│     ├─ <Route path="/admin/profile">
│     │  └─ <ProtectedRoute>
│     │     └─ <AdminProfile />
│     │        ├─ <AdminHeader>
│     │        ├─ <AdminSidebar>
│     │        └─ Profile Form
│     │
│     └─ <Route path="/manager/dashboard">
│        └─ <ProtectedRoute>
│           └─ <ManagerDashboard />
│              ├─ <ManagerHeader>
│              ├─ <ManagerSidebar>
│              └─ Manager Content
```

---

## 🔐 Authentication State Machine

```
                START
                 │
                 ▼
            ┌─────────┐
            │ LOGGED  │
            │   OUT   │
            └────┬────┘
                 │
         ┌───────┴────────┐
         │ User navigates │
         │    to login    │
         └────────┬───────┘
                  │
                  ▼
         ┌──────────────────┐
         │ Login Form Shows │
         │ Email + Password │
         └────────┬─────────┘
                  │
                  ▼
         ┌──────────────────┐
         │ User Submits     │
         │ Credentials      │
         └────────┬─────────┘
                  │
        ┌─────────┴──────────┐
        │                    │
        ▼ Invalid           ▼ Valid
    ┌────────┐          ┌────────────┐
    │ ERROR  │          │ Check Role │
    │ Message│          └─┬──┬───┬───┘
    └────────┘            │  │   │
                    ┌─────┘  │   └──────┐
                    │        │         │
                    ▼        ▼         ▼
               ┌────────┐ ┌──────┐ ┌──────────┐
               │ ADMIN  │ │MANAGER│ │PENDING   │
               │ PATH   │ │ PATH │ │ PATH     │
               └────┬───┘ └───┬──┘ └────┬─────┘
                    │        │       │
                    ▼        ▼       ▼
              ┌──────────┐  ┌──────┐  ┌─────┐
              │ /admin/  │  │/mgr/ │  │ERROR│
              │dashboard │  │dash  │  │Show │
              └──────────┘  └──────┘  └─────┘
                    │        │
              SET AUTH TOKEN & CURRENT USER
                    │
                    ▼
           ┌────────────────────┐
           │ DASHBOARD DISPLAYS │
           │ SPECIFIC CONTENT   │
           └────────┬───────────┘
                    │
              ┌──────┴──────┐
              │             │
         User Navigates  User Clicks
              or          Logout
              │             │
              └─────┬───────┘
                    │
                    ▼
         ┌───────────────────┐
         │ Clear Auth Token  │
         │ Clear Current User│
         │ localStorage.     │
         │ clear selected    │
         └────────┬──────────┘
                  │
                  ▼
            LOGGED OUT STATE
                  │
         User Returns Home ✓
```

---

## 💾 localStorage Schema

```
Key: "users"
Value: [
  {
    id: 1,
    email: "admin@talwar.com",
    password: "Admin@123",
    name: "Admin User",
    role: "Admin",
    branchIds: [1, 2, 3, 4],
    status: "Approved"
  },
  {
    id: 2,
    email: "manager1@talwar.com",
    password: "Manager@123",
    name: "John Doe",
    role: "Manager",
    branchIds: [1, 2],
    status: "Approved",
    phone: "9876543210"
  },
  {
    id: 3,
    email: "newuser@example.com",
    password: "NewPass@123",
    name: "New User",
    role: "Pending",
    status: "Pending",
    branchIds: [1],
    phone: "9999999999"
  }
]

Key: "branches"
Value: [
  {
    id: 1,
    name: "Main Branch",
    city: "Mumbai",
    code: "MUM-001",
    employees: 45
  },
  ... more branches
]

Key: "currentUser"
Value: {
  id: 1,
  name: "Admin User",
  email: "admin@talwar.com",
  role: "Admin",
  branchIds: [1, 2, 3, 4],
  status: "Approved"
}
(Note: password excluded from currentUser)

Key: "authToken"
Value: "token_1_1698787200000"

Key: "rememberEmail"
Value: "admin@talwar.com"
(Only set if user checked "Remember me")
```

---

## 🎯 Feature Matrix

```
Feature              │ Admin  │ Manager │ Pending │ Public
─────────────────────┼────────┼─────────┼─────────┼────────
Dashboard            │   ✓    │    ✓    │    ✗    │   ✗
View Requests        │   ✓    │    ✗    │    ✗    │   ✗
Approve Users        │   ✓    │    ✗    │    ✗    │   ✗
View All Branches    │   ✓    │    ✗    │    ✗    │   ✗
View Assigned Branch │   ✓    │    ✓    │    ✗    │   ✗
Generate Reports     │   ✓    │    ✓    │    ✗    │   ✗
Login                │   ✓    │    ✓    │    ✗    │   ✓
Register             │   ✓    │    ✓    │    ✓    │   ✓
Logout               │   ✓    │    ✓    │    ✗    │   ✗
View Profile         │   ✓    │    ✓    │    ✗    │   ✗
Edit Settings        │   ✓    │    ✗    │    ✗    │   ✗
Access API Methods   │   ✓    │    ✓    │    ✗    │   ✓
```

---

**This architecture ensures:**
- ✅ Clear separation of concerns
- ✅ Role-based access control
- ✅ Secure data flow
- ✅ Easy to extend
- ✅ Maintainable code structure
- ✅ Professional organization

Perfect for scaling to backend integration! 🚀

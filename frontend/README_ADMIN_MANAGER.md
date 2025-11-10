# 🏦 Talwar Bank Management System - Admin & Manager Portal

## 📋 Project Overview

This is a professional banking management system with separate dashboards for **Admins** and **Managers**. 

### Key Features:
- **Admin Control**: Full system access, approve/reject manager requests
- **Manager Operations**: Branch-specific operations and reporting
- **Role-Based Access**: Different dashboards based on user role
- **Responsive Design**: Works perfectly on mobile, tablet, and desktop
- **Professional Styling**: ICICI-inspired orange header with professional grey backgrounds
- **Smooth Animations**: Sidebar with sliding animations and hover effects
- **Local Storage**: All data persisted in browser localStorage

---

## 🔐 Login Credentials

### Admin (System Administrator)
```
Email: admin@talwar.com
Password: Admin@123
Access: All branches, system-wide management
```

### Managers (Branch Operations)
```
Manager 1:
Email: manager1@talwar.com
Password: Manager@123
Branches: Main Branch (Mumbai) + Downtown Branch (Delhi)

Manager 2:
Email: manager2@talwar.com
Password: Manager@456
Branches: Main Branch (Mumbai)
```

### Test Registration
```
Fill any name, email, phone, and password (8+ chars, mixed case, numbers)
Status: Will show "Awaiting admin approval"
Action: Login as admin to approve
```

---

## 🚀 How to Run

1. **Install Dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   - Navigate to: `http://localhost:5173` (or your Vite port)

---

## 📊 Dashboard Features

### Admin Dashboard (`/admin/dashboard`)
**Statistics Overview:**
- Total Managers: 24
- Total Branches: 4
- Active Users: 156
- Pending Requests: 5 (with red badge)
- Total Transactions: 12,540
- System Revenue: ₹2.3B

**Quick Actions:**
- 📋 View Requests
- 👥 Manage Managers
- 📊 View Reports
- ⚙️ Settings

**System Status:**
- Database Server (Operational)
- API Services (Operational)
- Security Layer (Operational)
- Backup System (In Progress)

---

### Manager Dashboard (`/manager/dashboard`)
**Branch Statistics:**
- Total Customers: 1,245
- Active Accounts: 892
- Daily Transactions: 2,156
- Branch Revenue: ₹45.2M
- Pending Loans: 23
- Total Employees: 45

**Quick Actions:**
- ➕ New Customer
- 💱 New Transaction
- 📊 Generate Report
- 📈 View Analytics

**Recent Activities:**
- Loan approvals
- Completed transfers
- New customer registrations

---

## 🎯 User Workflows

### Workflow 1: Admin Approves New Manager

1. **Register as New User** → `/register`
   - Fill in name, email, phone, password
   - Get message: "Awaiting admin approval"

2. **Admin Login** → `admin@talwar.com` / `Admin@123`
   - Redirected to `/admin/dashboard`

3. **View Requests** → `/admin/requests`
   - See pending registration
   - Click "Approve" button
   - User is now promoted to Manager

4. **New Manager Login**
   - Use credentials from step 1
   - Redirected to `/manager/dashboard`

---

### Workflow 2: Manager Views Branch Statistics

1. **Login as Manager** → `manager1@talwar.com` / `Manager@123`
   - Redirected to `/manager/dashboard`

2. **View Statistics**
   - See branch-specific metrics
   - All data from assigned branch(es)

3. **Quick Actions**
   - Click any quick action button
   - (Pages coming soon)

---

### Workflow 3: Use Mobile Navigation

1. **On Mobile Device or Narrow Screen**
   - View hamburger menu icon (☰) in top-left
   - Click to open sidebar

2. **Sidebar Animation**
   - Slides in from left with animation
   - Shows all menu items
   - Click any item to navigate (sidebar closes)
   - Click overlay to close

3. **Desktop**
   - Sidebar always visible
   - No hamburger menu needed

---

## 🎨 Design & Colors

### Color Scheme
- **Primary (Header)**: Orange gradient
  - Light orange: `#fbbf24` (orange-400)
  - Lighter orange: `#f9d95f` (orange-300)
  
- **Background**: Professional grey
  - Dark grey: `#374151` (gray-700)
  - Sidebar: `#1f2937` (gray-800)
  - Cards: White with opacity
  
- **Accents**: 
  - Success: Green
  - Warning/Pending: Red
  - Info: Blue

### Typography
- Headers: Bold, dark grey on white cards
- Interactive elements: Cursor changes on hover
- Smooth transitions: 200ms duration

### Animations
- Sidebar: Smooth slide-in (300ms)
- Cards: Hover lift effect + shadow
- Buttons: Scale up (105%) on hover
- Links: Underline on hover

---

## 📁 File Structure

```
frontend/src/
├── components/
│   ├── AdminHeader.jsx
│   ├── AdminSidebar.jsx
│   ├── ManagerHeader.jsx
│   ├── ManagerSidebar.jsx
│   └── ProtectedRoute.jsx
├── pages/
│   ├── admin/
│   │   ├── AdminDashboard.jsx
│   │   ├── AdminAccessRequests.jsx
│   │   └── AdminProfile.jsx
│   ├── manager/
│   │   └── ManagerDashboard.jsx
│   ├── LandingPage.jsx
│   ├── Login.jsx
│   └── Register.jsx
├── api.js
└── App.jsx
```

---

## 🔧 Technical Details

### Authentication
- Uses localStorage for user sessions
- Auth token stored as `authToken`
- Current user stored as `currentUser`
- Logout clears all session data

### Data Storage
- All data in browser localStorage
- User list: `users` key
- Branches: `branches` key
- Services: `services` key
- Utilities: `utilities` key

### Role-Based Routing
- Admin routes: `/admin/*`
- Manager routes: `/manager/*`
- Public routes: `/`, `/login`, `/register`
- Protected by `ProtectedRoute` component

---

## ✨ Key Features Implemented

✅ Separate Admin & Manager dashboards
✅ Sliding sidebar with animations
✅ Hamburger menu for mobile
✅ Access request approval system
✅ Role-based routing
✅ Professional styling with hover effects
✅ Responsive design
✅ System statistics display
✅ Quick action buttons
✅ Status indicators
✅ Badge notifications
✅ Recent activity feed
✅ Smooth page transitions

---

## 🚧 Future Enhancements

### Admin Panel
- [ ] Managers list with details
- [ ] Branch management interface
- [ ] Advanced reporting tools
- [ ] System settings & configuration
- [ ] User activity logs
- [ ] Performance analytics

### Manager Panel
- [ ] Customer database
- [ ] Transaction processing
- [ ] Loan management
- [ ] Report generation
- [ ] Employee management
- [ ] Branch settings

### General
- [ ] Backend API integration
- [ ] Database connectivity
- [ ] Real email notifications
- [ ] Advanced security
- [ ] Export to PDF/Excel
- [ ] Dark mode toggle

---

## 📞 Support

For issues or questions:
1. Check the STRUCTURE.md file for detailed component info
2. Review the login credentials above
3. Test with provided sample data
4. Check browser console for any errors

---

## 🎓 Testing Checklist

- [ ] Admin can login with admin@talwar.com
- [ ] Manager can login with manager1@talwar.com
- [ ] New users can register
- [ ] Admin can view pending requests
- [ ] Admin can approve new managers
- [ ] New managers can login after approval
- [ ] Sidebar opens/closes on mobile
- [ ] All buttons are clickable
- [ ] Hover effects work on desktop
- [ ] Dashboard loads with correct role
- [ ] Logout works from all pages
- [ ] Protected routes redirect to login

---

**Version**: 1.0
**Last Updated**: October 31, 2025
**Status**: ✅ Ready for Testing

Enjoy your professional banking management system! 🏦

# Data Structure Documentation

## Overview
This document describes the JSON data files used to populate the Talwar Bank application with realistic seed data.

## Data Files Location
All data files are located in: `src/data/`

## Data Files

### 1. users.json
Contains user accounts for both Admin and Manager roles.

**Fields:**
- `id`: Unique user identifier
- `name`: Full name of the user
- `email`: Email address
- `password`: Login password (for demo purposes)
- `phone`: Contact number
- `role`: User role (Admin/Manager)
- `status`: Account status (Active/Inactive)
- `createdAt`: Account creation date
- `department`: Department/division
- `branchId`: Associated branch (for managers)
- `avatar`: 2-letter avatar initials

**Sample Record:**
```json
{
  "id": "admin_001",
  "name": "Rajesh Kumar",
  "email": "rajesh.kumar@talwarbank.com",
  "password": "admin123",
  "phone": "+91-9876543210",
  "role": "Admin",
  "status": "Active",
  "createdAt": "2024-01-15",
  "department": "Administration",
  "avatar": "RK"
}
```

**Total Records:** 6 (2 Admins, 4 Managers)

---

### 2. branches.json
Contains information about bank branches and their management.

**Fields:**
- `id`: Unique branch identifier
- `name`: Branch name
- `code`: Branch code (city-number format)
- `city`: City location
- `state`: State/Region
- `address`: Full physical address
- `phone`: Branch phone number
- `email`: Branch email
- `managerId`: Associated manager ID
- `managerName`: Manager's name
- `employees`: Number of employees
- `status`: Branch status (Active/Inactive)
- `revenue`: Annual revenue
- `established`: Establishment date
- `customers`: Total customers at branch
- `branches`: Sub-branches information

**Sample Record:**
```json
{
  "id": "branch_001",
  "name": "Mumbai Central",
  "code": "MUM-001",
  "city": "Mumbai",
  "state": "Maharashtra",
  "address": "123 Marine Drive, Mumbai, 400020",
  "phone": "+91-2261234567",
  "email": "mumbai.central@talwarbank.com",
  "managerId": "manager_001",
  "managerName": "Vikram Singh",
  "employees": 45,
  "status": "Active",
  "revenue": "₹2,50,00,000",
  "established": "2015-06-15",
  "customers": 1250,
  "branches": [...]
}
```

**Total Records:** 4 branches across major Indian cities

---

### 3. customers.json
Contains customer account information.

**Fields:**
- `id`: Unique customer identifier
- `name`: Customer full name
- `email`: Email address
- `phone`: Contact number
- `accountType`: Savings/Current/etc.
- `balance`: Account balance
- `status`: Account status (Active/Inactive)
- `branchId`: Associated branch
- `address`: Customer address
- `accountNumber`: 10-digit account number
- `createdAt`: Account opening date
- `lastTransaction`: Last transaction date

**Sample Record:**
```json
{
  "id": "cust_001",
  "name": "Amit Verma",
  "email": "amit.verma@email.com",
  "phone": "+91-9876500001",
  "accountType": "Savings",
  "balance": "145000",
  "status": "Active",
  "branchId": "branch_001",
  "address": "10 Palm Avenue, Mumbai",
  "accountNumber": "1234567890001",
  "createdAt": "2023-06-15",
  "lastTransaction": "2025-10-28"
}
```

**Total Records:** 10 customers (2-3 per branch)

---

### 4. transactions.json
Contains transaction records between accounts.

**Fields:**
- `id`: Unique transaction identifier
- `fromAccount`: Source account number
- `toAccount`: Destination account number
- `amount`: Transaction amount
- `transactionType`: Type (Transfer/Withdrawal/Deposit)
- `status`: Transaction status (Completed/Pending)
- `date`: Transaction date
- `time`: Transaction time
- `description`: Transaction description
- `reference`: Transaction reference number
- `createdAt`: Creation timestamp

**Sample Record:**
```json
{
  "id": "txn_001",
  "fromAccount": "1234567890001",
  "toAccount": "1234567890002",
  "amount": 15000,
  "transactionType": "Transfer",
  "status": "Completed",
  "date": "2025-10-29",
  "time": "14:30:00",
  "description": "Payment for invoice #INV-2025-001",
  "reference": "TXN0000001",
  "createdAt": "2025-10-29T14:30:00Z"
}
```

**Total Records:** 10 transactions (recent activity)

---

### 5. services.json
Contains banking services offered.

**Fields:**
- `id`: Unique service identifier
- `name`: Service name
- `type`: Service type (Account/Loan/Card/etc.)
- `description`: Service description
- `status`: Service status (Active/Inactive)
- `minBalance`: Minimum balance requirement
- `interestRate`: Interest rate percentage
- `monthlyFee`: Monthly fee amount
- `taskCount`: Number of active tasks/applications
- `createdAt`: Service launch date

**Sample Record:**
```json
{
  "id": "svc_001",
  "name": "Savings Account",
  "type": "Account",
  "description": "Basic savings account with competitive interest rates",
  "status": "Active",
  "minBalance": "500",
  "interestRate": "4.5",
  "monthlyFee": "0",
  "taskCount": 245,
  "createdAt": "2024-01-10"
}
```

**Total Records:** 10 services (covering 6 service types)

---

### 6. reports.json
Contains generated reports and analytics.

**Fields:**
- `id`: Unique report identifier
- `type`: Report type (Daily Activity/Weekly/Monthly/etc.)
- `startDate`: Report period start date
- `endDate`: Report period end date
- `generatedOn`: Report generation date
- `generatedBy`: Admin ID who generated report
- `summary`: Report summary text
- `managerId`: Associated manager (if branch-specific)
- `branchId`: Associated branch (if applicable)
- `status`: Report status (Completed/Processing)
- `metrics`: Key performance metrics object

**Sample Record:**
```json
{
  "id": "rpt_001",
  "type": "Daily Activity",
  "startDate": "2025-10-29",
  "endDate": "2025-10-29",
  "generatedOn": "2025-10-29",
  "generatedBy": "admin_001",
  "summary": "Daily Activity Report - 15 transactions processed...",
  "managerId": "manager_001",
  "branchId": "branch_001",
  "status": "Completed",
  "metrics": {
    "totalTransactions": 15,
    "totalAmount": 245500,
    "activeAccounts": 245,
    "newAccounts": 3
  }
}
```

**Total Records:** 8 reports (various types and time periods)

---

### 7. accessRequests.json
Contains access requests from users for specific permissions.

**Fields:**
- `id`: Unique request identifier
- `userId`: Requesting user ID
- `userName`: User's full name
- `email`: User's email
- `role`: User's role
- `requestType`: Type of access requested
- `status`: Request status (Pending/Approved/Rejected)
- `reason`: Reason for request
- `createdAt`: Request creation date
- `submittedAt`: Request submission timestamp
- `approvedBy`: Admin ID (if approved)
- `approvedAt`: Approval timestamp (if approved)
- `rejectedBy`: Admin ID (if rejected)
- `rejectedAt`: Rejection timestamp (if rejected)
- `rejectionReason`: Reason for rejection (if rejected)

**Sample Record:**
```json
{
  "id": "req_001",
  "userId": "manager_001",
  "userName": "Vikram Singh",
  "email": "vikram.singh@talwarbank.com",
  "role": "Manager",
  "requestType": "Account Access",
  "status": "Pending",
  "reason": "Need access to new branch records",
  "createdAt": "2025-10-28",
  "submittedAt": "2025-10-28T10:30:00Z"
}
```

**Total Records:** 4 requests (different statuses)

---

## Data Initialization

The data is automatically initialized to localStorage when the app starts using `initializeLocalStorage.js`.

### How It Works:
1. App loads (`main.jsx`)
2. `initializeLocalStorage()` is called
3. Each JSON file is loaded into the corresponding localStorage key
4. If localStorage already contains data, it's not overwritten

### Usage in Components:
```javascript
// Load data from localStorage
const customers = JSON.parse(localStorage.getItem('customers') || '[]')
const transactions = JSON.parse(localStorage.getItem('transactions') || '[]')

// Perform operations
const newTransaction = { /* ... */ }
const allTransactions = [...transactions, newTransaction]
localStorage.setItem('transactions', JSON.stringify(allTransactions))
```

---

## Reset Data Functions

### Clear All Data:
```javascript
import { clearAllData } from '@/utils/initializeLocalStorage'
clearAllData() // Removes all data from localStorage
```

### Reset to Initial State:
```javascript
import { resetData } from '@/utils/initializeLocalStorage'
resetData() // Clears and re-initializes all data
```

---

## Data Relationships

```
Users
  ├── Admin (2) - Full system access
  └── Manager (4) - Branch-level access
       └── Branch (1:1 relationship)
            ├── Customers (2-3 per branch)
            │    ├── Accounts
            │    └── Transactions
            └── Services (shared across all branches)
```

---

## Statistics Summary

| Entity | Count | Details |
|--------|-------|---------|
| Users | 6 | 2 Admin, 4 Manager |
| Branches | 4 | Mumbai, Delhi, Bangalore, Hyderabad |
| Customers | 10 | Across all branches |
| Transactions | 10 | Recent transactions |
| Services | 10 | Various banking services |
| Reports | 8 | Different types and periods |
| Access Requests | 4 | Various statuses |

---

## Testing Data

### Test Credentials:

**Admin Login:**
- Email: `rajesh.kumar@talwarbank.com`
- Password: `admin123`

**Manager Login:**
- Email: `vikram.singh@talwarbank.com`
- Password: `manager123`

---

## Adding More Data

To add more data to any entity:

1. Edit the corresponding JSON file in `src/data/`
2. Follow the schema structure
3. Assign unique IDs
4. The new data will be loaded on next app restart

---

## Performance Considerations

- All data is stored in browser's localStorage (5-10MB limit)
- For production, migrate to a backend database
- Current implementation suitable for demo/development purposes
- Data persists across browser sessions

---

## Future Enhancements

- [ ] Migrate to backend database (MongoDB/PostgreSQL)
- [ ] Implement real-time data synchronization
- [ ] Add data pagination for large datasets
- [ ] Implement data encryption for sensitive fields
- [ ] Add backup and recovery mechanisms

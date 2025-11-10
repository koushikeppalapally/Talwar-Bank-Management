// API Handler - Manages all data operations with localStorage

const API = {
  // Initialize default data in localStorage
  initializeData: () => {
    if (!localStorage.getItem('users')) {
      const defaultUsers = [
        {
          id: 1,
          email: 'admin@talwar.com',
          password: 'Admin@123',
          name: 'Admin User',
          role: 'Admin',
          branchIds: [1, 2, 3, 4],
          status: 'Approved',
        },
        {
          id: 2,
          email: 'manager1@talwar.com',
          password: 'Manager@123',
          name: 'John Doe',
          role: 'Manager',
          branchIds: [1, 2],
          status: 'Approved',
        },
        {
          id: 3,
          email: 'manager2@talwar.com',
          password: 'Manager@456',
          name: 'Jane Smith',
          role: 'Manager',
          branchIds: [1],
          status: 'Approved',
        },
      ]
      localStorage.setItem('users', JSON.stringify(defaultUsers))
    }

    if (!localStorage.getItem('branches')) {
      const branches = [
        {
          id: 1,
          name: 'Main Branch',
          city: 'Mumbai',
          code: 'MUM-001',
          employees: 45,
        },
        {
          id: 2,
          name: 'Downtown Branch',
          city: 'Delhi',
          code: 'DEL-002',
          employees: 38,
        },
        {
          id: 3,
          name: 'Harbor Branch',
          city: 'Bangalore',
          code: 'BLR-003',
          employees: 52,
        },
        {
          id: 4,
          name: 'North Branch',
          city: 'Hyderabad',
          code: 'HYD-004',
          employees: 32,
        },
      ]
      localStorage.setItem('branches', JSON.stringify(branches))
    }

    if (!localStorage.getItem('services')) {
      const services = [
        {
          id: 1,
          name: 'Account Opening',
          icon: 'wallet',
          description: 'Open new customer accounts',
          activeCount: 12,
        },
        {
          id: 2,
          name: 'Loan Management',
          icon: 'briefcase',
          description: 'Manage and process loans',
          activeCount: 28,
        },
        {
          id: 3,
          name: 'Deposits & Withdrawals',
          icon: 'arrow-down-up',
          description: 'Handle cash transactions',
          activeCount: 45,
        },
        {
          id: 4,
          name: 'Fund Transfers',
          icon: 'send',
          description: 'Manage fund transfers',
          activeCount: 67,
        },
      ]
      localStorage.setItem('services', JSON.stringify(services))
    }

    if (!localStorage.getItem('utilities')) {
      const utilities = [
        {
          id: 1,
          name: 'Customer Database',
          icon: 'users',
          description: 'View and manage customer records',
          status: 'Active',
        },
        {
          id: 2,
          name: 'Transaction Reports',
          icon: 'bar-chart',
          description: 'Generate transaction reports',
          status: 'Active',
        },
        {
          id: 3,
          name: 'Compliance Audit',
          icon: 'check-circle',
          description: 'Audit and compliance checks',
          status: 'Scheduled',
        },
        {
          id: 4,
          name: 'Security Logs',
          icon: 'shield',
          description: 'View system security logs',
          status: 'Active',
        },
      ]
      localStorage.setItem('utilities', JSON.stringify(utilities))
    }
  },

  // User Authentication
  login: (email, password) => {
    try {
      const users = JSON.parse(localStorage.getItem('users') || '[]')
      const user = users.find((u) => u.email === email && u.password === password)

      if (user) {
        const { password: _, ...userWithoutPassword } = user
        localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword))
        localStorage.setItem('authToken', `token_${user.id}_${Date.now()}`)
        return { success: true, user: userWithoutPassword }
      }

      return { success: false, message: 'Invalid email or password' }
    } catch (error) {
      console.error('Login error:', error)
      return { success: false, message: 'Login failed' }
    }
  },

  // User Registration
  register: (fullName, email, phone, password) => {
    try {
      const users = JSON.parse(localStorage.getItem('users') || '[]')

      // Check if user already exists
      if (users.find((u) => u.email === email)) {
        return { success: false, message: 'Email already registered' }
      }

      const newUser = {
        id: users.length + 1,
        email,
        password,
        name: fullName,
        phone,
        role: 'Pending',
        branchIds: [1], // Default to Main Branch, pending admin approval
        status: 'Pending',
      }

      users.push(newUser)
      localStorage.setItem('users', JSON.stringify(users))

      return {
        success: true,
        message: 'Registration successful. Awaiting admin approval. You will be notified via email.',
      }
    } catch (error) {
      console.error('Registration error:', error)
      return { success: false, message: 'Registration failed' }
    }
  },

  // Get Current User
  getCurrentUser: () => {
    try {
      const token = localStorage.getItem('authToken')
      if (!token) return null

      const user = JSON.parse(localStorage.getItem('currentUser') || 'null')
      return user
    } catch (error) {
      console.error('Get current user error:', error)
      return null
    }
  },

  // Logout
  logout: () => {
    localStorage.removeItem('authToken')
    localStorage.removeItem('currentUser')
    return { success: true }
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return localStorage.getItem('authToken') !== null
  },

  // Get all branches
  getBranches: () => {
    try {
      const branches = JSON.parse(localStorage.getItem('branches') || '[]')
      return branches
    } catch (error) {
      console.error('Get branches error:', error)
      return []
    }
  },

  // Get user's accessible branches
  getUserBranches: (userId) => {
    try {
      const users = JSON.parse(localStorage.getItem('users') || '[]')
      const user = users.find((u) => u.id === userId)

      if (!user) return []

      const branches = JSON.parse(localStorage.getItem('branches') || '[]')
      return branches.filter((b) => user.branchIds.includes(b.id))
    } catch (error) {
      console.error('Get user branches error:', error)
      return []
    }
  },

  // Get all services
  getServices: () => {
    try {
      const services = JSON.parse(localStorage.getItem('services') || '[]')
      return services
    } catch (error) {
      console.error('Get services error:', error)
      return []
    }
  },

  // Get all utilities
  getUtilities: () => {
    try {
      const utilities = JSON.parse(localStorage.getItem('utilities') || '[]')
      return utilities
    } catch (error) {
      console.error('Get utilities error:', error)
      return []
    }
  },

  // Get branch statistics
  getBranchStatistics: (branchId) => {
    return {
      totalCustomers: 1245,
      activeAccounts: 892,
      dailyTransactions: 2156,
      branchRevenue: '₹45.2M',
    }
  },

  // Update user profile
  updateUserProfile: (userId, profileData) => {
    try {
      const users = JSON.parse(localStorage.getItem('users') || '[]')
      const userIndex = users.findIndex((u) => u.id === userId)

      if (userIndex === -1) {
        return { success: false, message: 'User not found' }
      }

      users[userIndex] = { ...users[userIndex], ...profileData }
      localStorage.setItem('users', JSON.stringify(users))

      // Update current user if it's the logged-in user
      const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null')
      if (currentUser && currentUser.id === userId) {
        const { password: _, ...userWithoutPassword } = users[userIndex]
        localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword))
      }

      return { success: true, user: users[userIndex] }
    } catch (error) {
      console.error('Update profile error:', error)
      return { success: false, message: 'Update failed' }
    }
  },
}

// Initialize data on app load
API.initializeData()

// ============= TALWAR AI BACKEND INTEGRATION =============

/**
 * Chat with Talwar AI Backend
 * Sends user message + localStorage data to Python backend for AI analysis
 */
export async function chatWithTalwarAI(userMessage, currentUser) {
  try {
    // Get all data from localStorage
    const transactions = JSON.parse(localStorage.getItem('transactions') || '[]')
    const customers = JSON.parse(localStorage.getItem('customers') || '[]')
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const branches = JSON.parse(localStorage.getItem('branches') || '[]')
    const reports = JSON.parse(localStorage.getItem('reports') || '[]')
    const services = JSON.parse(localStorage.getItem('services') || '[]')

    // Send to Python backend
    const response = await fetch('http://localhost:8000/api/chatbot/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: userMessage,
        transactions,
        customers,
        users,
        branches,
        reports,
        services,
        user_role: currentUser?.role || 'admin'
      })
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    return data.response
  } catch (error) {
    console.error('Chat with Talwar AI error:', error)
    return "Sorry, I couldn't connect to the AI backend. Please make sure it's running on http://localhost:8000"
  }
}

/**
 * Check if Talwar AI Backend is running
 */
export async function checkTalwarAIBackend() {
  try {
    const response = await fetch('http://localhost:8000/health')
    return response.ok
  } catch (error) {
    console.error('Backend health check failed:', error)
    return false
  }
}

export default API

import usersData from '../data/users.json'
import branchesData from '../data/branches.json'
import customersData from '../data/customers.json'
import transactionsData from '../data/transactions.json'
import servicesData from '../data/services.json'
import reportsData from '../data/reports.json'
import accessRequestsData from '../data/accessRequests.json'

/**
 * Initialize localStorage with JSON data
 * Call this once on app startup to populate localStorage with seed data
 */
export const initializeLocalStorage = () => {
  try {
    // Initialize users
    if (!localStorage.getItem('users') || localStorage.getItem('users') === '[]') {
      localStorage.setItem('users', JSON.stringify(usersData))
      console.log('✓ Users data initialized')
    }

    // Initialize branches
    if (!localStorage.getItem('branches') || localStorage.getItem('branches') === '[]') {
      localStorage.setItem('branches', JSON.stringify(branchesData))
      console.log('✓ Branches data initialized')
    }

    // Initialize customers
    if (!localStorage.getItem('customers') || localStorage.getItem('customers') === '[]') {
      localStorage.setItem('customers', JSON.stringify(customersData))
      console.log('✓ Customers data initialized')
    }

    // Initialize transactions
    if (!localStorage.getItem('transactions') || localStorage.getItem('transactions') === '[]') {
      localStorage.setItem('transactions', JSON.stringify(transactionsData))
      console.log('✓ Transactions data initialized')
    }

    // Initialize services
    if (!localStorage.getItem('services') || localStorage.getItem('services') === '[]') {
      localStorage.setItem('services', JSON.stringify(servicesData))
      console.log('✓ Services data initialized')
    }

    // Initialize reports
    if (!localStorage.getItem('reports') || localStorage.getItem('reports') === '[]') {
      localStorage.setItem('reports', JSON.stringify(reportsData))
      console.log('✓ Reports data initialized')
    }

    // Initialize access requests
    if (!localStorage.getItem('accessRequests') || localStorage.getItem('accessRequests') === '[]') {
      localStorage.setItem('accessRequests', JSON.stringify(accessRequestsData))
      console.log('✓ Access Requests data initialized')
    }

    console.log('🚀 All data successfully initialized to localStorage')
    return true
  } catch (error) {
    console.error('❌ Error initializing localStorage:', error)
    return false
  }
}

/**
 * Clear all app data from localStorage
 * Useful for testing or resetting the app
 */
export const clearAllData = () => {
  try {
    localStorage.removeItem('users')
    localStorage.removeItem('branches')
    localStorage.removeItem('customers')
    localStorage.removeItem('transactions')
    localStorage.removeItem('services')
    localStorage.removeItem('reports')
    localStorage.removeItem('accessRequests')
    localStorage.removeItem('currentUser')
    console.log('✓ All data cleared from localStorage')
    return true
  } catch (error) {
    console.error('❌ Error clearing localStorage:', error)
    return false
  }
}

/**
 * Reset data to initial state
 * Clears all and re-initializes
 */
export const resetData = () => {
  clearAllData()
  initializeLocalStorage()
}

export default initializeLocalStorage

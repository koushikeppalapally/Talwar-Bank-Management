import { Link } from 'react-router-dom'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-500">
      {/* Navigation */}
      <nav className="bg-orange-400 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <span className="text-3xl">⚔️</span>
              <h1 className="text-2xl font-bold text-white">Talwar Bank</h1>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a href="#features" className="text-orange-900 hover:text-orange-100 px-3 py-2 text-sm font-medium transition duration-200">
                  Features
                </a>
                <a href="#about" className="text-orange-900 hover:text-orange-100 px-3 py-2 text-sm font-medium transition duration-200">
                  About
                </a>
              </div>
            </div>
            <div className="flex space-x-3">
              <Link
                to="/login"
                className="text-orange-100 hover:text-white hover:bg-orange-700 px-4 py-2 text-sm font-medium transition duration-200 rounded-lg"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-white hover:bg-gray-100 text-orange-600 hover:text-orange-700 px-6 py-2 rounded-lg text-sm font-medium transition duration-200 shadow-md"
              >
                Request Access
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="text-center">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Professional Banking Management System
          </h2>
          <p className="text-xl text-gray-700 mb-10 max-w-2xl mx-auto leading-relaxed">
            Powerful operations platform designed for banking managers and officials. Manage accounts, transactions, and customer data with enterprise-grade security.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/login"
              className="bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
            >
              Official Login
            </Link>
            <Link
              to="/register"
              className="bg-white hover:bg-gray-100 text-orange-600 font-semibold py-3 px-8 rounded-lg transition duration-200 border-2 border-orange-600 hover:border-orange-700 transform hover:scale-105"
            >
              Request Access
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-white py-20 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">Core Features</h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Comprehensive banking management capabilities for modern financial institutions</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-gray-50 rounded-xl p-8 shadow-sm hover:shadow-xl transition duration-300 border border-gray-200 hover:border-orange-400 hover:bg-orange-50 cursor-pointer transform hover:-translate-y-1">
              <div className="w-14 h-14 bg-orange-100 rounded-lg flex items-center justify-center mb-4 text-orange-600">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h10m4 0a1 1 0 11-2 0 1 1 0 012 0z" />
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Account Management</h4>
              <p className="text-gray-600 text-sm">
                Comprehensive account management tools for customer accounts and portfolio tracking with full audit trails.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-gray-50 rounded-xl p-8 shadow-sm hover:shadow-xl transition duration-300 border border-gray-200 hover:border-orange-400 hover:bg-orange-50 cursor-pointer transform hover:-translate-y-1">
              <div className="w-14 h-14 bg-orange-100 rounded-lg flex items-center justify-center mb-4 text-orange-600">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.856-1.487M15 10a3 3 0 11-6 0 3 3 0 016 0zM6 20a9 9 0 0118 0" />
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Customer Relations</h4>
              <p className="text-gray-600 text-sm">
                Manage customer relationships and interactions with detailed profiles and communication history.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-gray-50 rounded-xl p-8 shadow-sm hover:shadow-xl transition duration-300 border border-gray-200 hover:border-orange-400 hover:bg-orange-50 cursor-pointer transform hover:-translate-y-1">
              <div className="w-14 h-14 bg-orange-100 rounded-lg flex items-center justify-center mb-4 text-orange-600">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Reports & Analytics</h4>
              <p className="text-gray-600 text-sm">
                Real-time reporting and advanced analytics for data-driven decision making and performance tracking.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-gray-50 rounded-xl p-8 shadow-sm hover:shadow-xl transition duration-300 border border-gray-200 hover:border-orange-400 hover:bg-orange-50 cursor-pointer transform hover:-translate-y-1">
              <div className="w-14 h-14 bg-orange-100 rounded-lg flex items-center justify-center mb-4 text-orange-600">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Security & Compliance</h4>
              <p className="text-gray-600 text-sm">
                Enterprise-grade security with encryption, audit trails, and regulatory compliance management.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-gray-50 rounded-xl p-8 shadow-sm hover:shadow-xl transition duration-300 border border-gray-200 hover:border-orange-400 hover:bg-orange-50 cursor-pointer transform hover:-translate-y-1">
              <div className="w-14 h-14 bg-orange-100 rounded-lg flex items-center justify-center mb-4 text-orange-600">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Operations Control</h4>
              <p className="text-gray-600 text-sm">
                Centralized control over all banking operations with real-time monitoring and transaction management.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-gray-50 rounded-xl p-8 shadow-sm hover:shadow-xl transition duration-300 border border-gray-200 hover:border-orange-400 hover:bg-orange-50 cursor-pointer transform hover:-translate-y-1">
              <div className="w-14 h-14 bg-orange-100 rounded-lg flex items-center justify-center mb-4 text-orange-600">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 8.048M7.582 9.115a4 4 0 110 8.048M6 12a6 6 0 1112 0 6 6 0 01-12 0z" />
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Team Collaboration</h4>
              <p className="text-gray-600 text-sm">
                Role-based access control with seamless multi-branch collaboration and team management.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h3 className="text-4xl font-bold text-gray-900 mb-8">About Talwar Bank Management</h3>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-6 leading-relaxed">
            Talwar Bank Management System is an enterprise-grade digital banking platform built for modern financial institutions. Designed with industry standards and regulatory compliance, it provides comprehensive tools for banking operations.
          </p>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Trusted by banking professionals across multiple branches for consistent service quality and operational excellence.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-100 text-center py-8 border-t border-gray-800 mt-12">
        <p>&copy; 2024 Talwar Bank Management. All rights reserved.</p>
      </footer>
    </div>
  )
}

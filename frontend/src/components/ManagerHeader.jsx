import { useNavigate } from 'react-router-dom'
import API from '../api'
import TalwarAI from './TalwarAI'

export default function ManagerHeader({ onMenuToggle, currentUser }) {
  const navigate = useNavigate()

  const handleLogout = () => {
    API.logout()
    navigate('/')
  }

  return (
    <header className="bg-gradient-to-r from-orange-400 to-orange-300 shadow-lg sticky top-0 z-20">
      <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
        {/* Left Section - Hamburger Menu */}
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuToggle}
            className="p-2 hover:bg-orange-500 rounded-lg transition-all duration-200 cursor-pointer"
            title="Toggle Menu"
          >
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>

          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="text-3xl">⚔️</span>
            <div>
              <h1 className="text-xl font-bold text-white">Talwar Bank</h1>
              <p className="text-xs text-orange-100">Manager Dashboard</p>
            </div>
          </div>
        </div>

        {/* Right Section - User & Logout */}
        <div className="flex items-center gap-4">
          {/* Talwar AI Chatbot - now with label */}
          <TalwarAI />

          {/* User Info */}
          <div className="hidden sm:flex flex-col items-end">
            <p className="text-sm font-semibold text-white">{currentUser?.name}</p>
            <p className="text-xs text-orange-100">{currentUser?.role}</p>
          </div>

          {/* User Avatar */}
          <div className="w-10 h-10 bg-white bg-opacity-30 rounded-full flex items-center justify-center text-white font-bold border-2 border-white">
            {currentUser?.name?.split(' ').map(n => n[0]).join('') || 'M'}
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-all duration-200 cursor-pointer transform hover:scale-105 shadow-md"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  )
}

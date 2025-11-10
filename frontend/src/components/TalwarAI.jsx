import React, { useState, useRef, useEffect } from 'react'
import API from '../api'

export default function TalwarAI() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: 'Hello! I\'m Talwar AI, your banking assistant. How can I help you today?',
      sender: 'bot',
      timestamp: new Date()
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return

    const messageText = inputValue

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: messageText,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsLoading(true)

    try {
      // Get current user
      const currentUser = API.getCurrentUser()

      // ✅ REFRESH DATA FROM LOCALSTORAGE (ensures latest data)
      // This loads the most recent data from the database
      const transactions = JSON.parse(localStorage.getItem('transactions') || '[]')
      const customers = JSON.parse(localStorage.getItem('customers') || '[]')
      const users = JSON.parse(localStorage.getItem('users') || '[]')
      const branches = JSON.parse(localStorage.getItem('branches') || '[]')
      const reports = JSON.parse(localStorage.getItem('reports') || '[]')
      const services = JSON.parse(localStorage.getItem('services') || '[]')
      const accessRequests = JSON.parse(localStorage.getItem('accessRequests') || '[]')

      // Call backend AI with fresh data
      const response = await fetch('http://localhost:8000/api/chatbot/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: messageText,
          transactions,
          customers,
          users,
          branches,
          reports,
          services,
          accessRequests,
          user_role: currentUser?.role || 'admin'
        })
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      const aiResponse = data.response

      const botResponse = {
        id: messages.length + 2,
        text: aiResponse,
        sender: 'bot',
        timestamp: new Date()
      }
      
      setMessages(prev => [...prev, botResponse])
    } catch (error) {
      console.error('Chat error:', error)
      const errorResponse = {
        id: messages.length + 2,
        text: "Sorry, I encountered an error. Please make sure the backend is running.",
        sender: 'bot',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorResponse])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <>
      {/* Chatbot Button - now with label and icon */}
      <button
        onClick={() => setIsOpen(true)}
        className="relative flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-lg shadow-md hover:from-orange-600 hover:to-orange-700 transition-all duration-200 cursor-pointer group"
        title="Open Talwar AI Assistant"
      >
        {/* Glitter sparkle effect */}
        <span className="relative flex items-center">
          <span className="absolute -top-1 -left-1 w-2 h-2 bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-full opacity-80 animate-pulse"></span>
          <span className="absolute -bottom-1 -right-1 w-1.5 h-1.5 bg-gradient-to-br from-blue-300 to-blue-500 rounded-full opacity-70 animate-pulse" style={{ animationDelay: '0.3s' }}></span>
          <span className="absolute top-1 right-0 w-1 h-1 bg-gradient-to-br from-purple-300 to-purple-500 rounded-full opacity-60 animate-pulse" style={{ animationDelay: '0.6s' }}></span>
          {/* Icon - Gemini-like */}
          <svg
            className="w-6 h-6 text-white relative z-10"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
          </svg>
        </span>
        <span className="ml-7 text-base font-bold tracking-wide">Talwar AI</span>
      </button>

      {/* Fullscreen Chatbot Modal */}
      {isOpen && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black bg-opacity-40 z-40"
            onClick={() => setIsOpen(false)}
          ></div>

          {/* Centered Modal */}
          <div className="fixed inset-0 flex items-center justify-center z-50">
            <div className="w-full max-w-2xl h-[80vh] bg-white rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-gray-200 relative animate-fadeIn">
              {/* Header */}
              <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {/* Talwar AI Logo */}
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-300 to-blue-500 rounded-full blur-md opacity-50"></div>
                    <div className="relative w-10 h-10 bg-white rounded-full flex items-center justify-center">
                      <span className="text-lg font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">✨</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-2xl">Talwar AI</h3>
                    <p className="text-xs text-orange-100">Banking Assistant</p>
                  </div>
                </div>

                {/* Close Button */}
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-orange-700 rounded-lg transition-all duration-200"
                  title="Close"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Messages Container */}
              <div className="flex-1 overflow-y-auto p-6 space-y-5 bg-gray-50">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {message.sender === 'bot' && (
                      <div className="flex gap-2 max-w-md">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center flex-shrink-0">
                          <span className="text-lg">🤖</span>
                        </div>
                        <div className="bg-white rounded-2xl rounded-tl-none px-5 py-4 shadow-sm border border-gray-200">
                          <p className="text-gray-800 text-base leading-relaxed whitespace-pre-wrap break-words">{message.text}</p>
                          <p className="text-xs text-gray-400 mt-1">
                            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                    )}

                    {message.sender === 'user' && (
                      <div className="flex gap-2 max-w-md justify-end">
                        <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl rounded-tr-none px-5 py-4 shadow-md">
                          <p className="text-base leading-relaxed">{message.text}</p>
                          <p className="text-xs text-orange-100 mt-1">
                            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                {isLoading && (
                  <div className="flex justify-start">
                    <div className="flex gap-2">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center flex-shrink-0">
                        <span className="text-lg">🤖</span>
                      </div>
                      <div className="bg-white rounded-2xl rounded-tl-none px-5 py-4 shadow-sm border border-gray-200">
                        <div className="flex gap-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="border-t border-gray-200 p-6 bg-white">
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ask me anything..."
                    className="flex-1 px-5 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
                    disabled={isLoading}
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={isLoading || !inputValue.trim()}
                    className="p-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full hover:from-orange-600 hover:to-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9-7-9-7m0 0l-9 7 9 7" />
                    </svg>
                  </button>
                </div>

                {/* Helper Text */}
                <p className="text-xs text-gray-500 mt-2 text-center">
                  Press <span className="font-semibold">Enter</span> to send
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  )
}

# 🤖 Talwar AI Backend - Setup Guide

## ✅ What's Included

Your Python backend is now ready! Here's what we've created:

```
backend/
├── main.py              # FastAPI application with Gemini AI integration
├── requirements.txt     # Python dependencies
├── .env                # Configuration file (with placeholder for API key)
└── README.md           # This file
```

---

## 🚀 Quick Start (5 Minutes)

### **Step 1: Get Your Google Gemini API Key**

1. Go to: https://ai.google.dev
2. Click "Get API Key"
3. Create a new API key (free tier: 60 requests/minute)
4. Copy the key

### **Step 2: Add API Key to `.env`**

Open `backend/.env` and paste your API key:

```env
GOOGLE_AI_API_KEY=your_api_key_here_paste_it
```

### **Step 3: Set Up Python Environment**

```powershell
cd backend
python -m venv venv
venv\Scripts\activate
```

### **Step 4: Install Dependencies**

```powershell
pip install -r requirements.txt
```

### **Step 5: Run Backend**

```powershell
python main.py
```

You should see:
```
============================================================
🤖 Talwar AI Backend Starting...
============================================================
📍 Backend running at: http://localhost:8000
📚 API Docs at: http://localhost:8000/docs
❤️  Health Check at: http://localhost:8000/health
============================================================
```

---

## 🧪 Test Backend (Before Using in Frontend)

### **Option 1: Using Browser**

1. Go to: http://localhost:8000/docs
2. Click on "POST /api/chatbot/chat"
3. Click "Try it out"
4. Paste this in the request body:

```json
{
  "message": "Hello, how are you?",
  "transactions": [],
  "customers": [],
  "users": [],
  "branches": [],
  "reports": [],
  "services": [],
  "user_role": "admin"
}
```

5. Click "Execute"

You should get a response from Gemini AI!

### **Option 2: Using PowerShell**

```powershell
$body = @{
    message = "Hello, how are you?"
    transactions = @()
    customers = @()
    users = @()
    branches = @()
    reports = @()
    services = @()
    user_role = "admin"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:8000/api/chatbot/chat" `
  -Method POST `
  -ContentType "application/json" `
  -Body $body
```

---

## 📁 How It Works

### **Flow Diagram**

```
React Frontend (TalwarAI.jsx)
         ↓
    User types message
         ↓
    Gets localStorage data (transactions, customers, etc.)
         ↓
    Sends to backend: POST /api/chatbot/chat
         ↓
Python Backend (main.py)
         ↓
    Receives message + banking data
         ↓
    Builds AI context from data
         ↓
    Calls Google Gemini API
         ↓
    Gemini analyzes message + context
         ↓
    Returns smart response
         ↓
    Sends back to Frontend
         ↓
    Chatbot displays response
```

---

## 🎯 What AI Can Do

With access to your banking data, Talwar AI can answer:

✅ "What are my recent transactions?" → Analyzes transaction data  
✅ "Which customers have high balances?" → Sorts customer data  
✅ "How many branches do we have?" → Counts branch data  
✅ "Show me transaction summary" → Provides insights  
✅ "What services do we offer?" → Lists services  
✅ "How many users are active?" → Counts users  
✅ "Filter transactions above ₹50,000" → Analyzes amounts  
✅ "Generate a quick report" → Analyzes report data  

---

## 🔑 Environment Variables

### `.env` File

```
GOOGLE_AI_API_KEY=your_gemini_api_key_here
```

**That's all you need!** The backend handles the rest.

---

## 📡 API Endpoints

### **1. Chat with AI**
```
POST /api/chatbot/chat

Request:
{
  "message": "What are my recent transactions?",
  "transactions": [...],
  "customers": [...],
  "users": [...],
  "branches": [...],
  "reports": [...],
  "services": [...],
  "user_role": "admin"
}

Response:
{
  "response": "You have 5 recent transactions...",
  "timestamp": "2025-11-02T10:30:00.123456"
}
```

### **2. Health Check**
```
GET /api/chatbot/status

Response:
{
  "backend": "running",
  "ai_model": "gemini-pro",
  "timestamp": "2025-11-02T10:30:00.123456"
}
```

### **3. Backend Health**
```
GET /health

Response:
{
  "status": "healthy",
  "message": "Talwar AI Backend is running"
}
```

---

## 🐛 Troubleshooting

### **Error: "API key not valid"**
- Check your `.env` file
- Make sure API key is correct
- Get a new key from https://ai.google.dev

### **Error: "Connection refused"**
- Make sure backend is running: `python main.py`
- Check if it's on `http://localhost:8000`

### **Error: "No module named 'fastapi'"**
- Make sure you installed dependencies: `pip install -r requirements.txt`
- Make sure virtual environment is activated: `venv\Scripts\activate`

### **Error: "CORS error" in frontend**
- Backend CORS is already configured for `http://localhost:5173`
- If using different port, update it in `main.py` line 13-17

---

## 🛠️ Next Steps

1. ✅ Backend running on `http://localhost:8000`
2. ⏭️ Start frontend: `cd frontend && npm run dev`
3. ⏭️ Open browser to `http://localhost:5173`
4. ⏭️ Click "Talwar AI" button in header
5. ⏭️ Start chatting!

---

## 📚 Backend Code Breakdown

### **main.py Structure**

```python
# 1. Imports & Setup (Lines 1-20)
   - FastAPI, CORS, Pydantic models
   - Gemini AI initialization

# 2. Request/Response Models (Lines 22-33)
   - ChatRequest: What frontend sends
   - ChatResponse: What backend returns

# 3. Helper Functions (Lines 35-70)
   - build_context_prompt(): Creates AI prompt
   - format_data(): Formats data for AI
   - sanitize_response(): Cleans response

# 4. API Endpoints (Lines 72+)
   - GET /health: Backend status
   - POST /api/chatbot/chat: Main AI endpoint
   - GET /api/chatbot/status: AI model status
```

---

## 🎓 Learning Resources

- **FastAPI**: https://fastapi.tiangolo.com
- **Google Gemini API**: https://ai.google.dev
- **Python Virtual Environments**: https://docs.python.org/3/tutorial/venv.html

---

## ✨ Key Features

✅ **Minimal Setup** - Only 5 files, ~150 lines of code  
✅ **No Database** - Uses localStorage data from frontend  
✅ **Smart AI** - Analyzes banking data for intelligent responses  
✅ **Fast** - Lightweight FastAPI backend  
✅ **Free** - Using Google Gemini free tier  
✅ **Easy Integration** - Ready to use with React frontend  

---

## 📞 Support

If you encounter issues:
1. Check the troubleshooting section above
2. Verify API key is correct
3. Ensure both frontend and backend are running
4. Check browser console for errors

---

**Ready to chat? Start the backend and enjoy Talwar AI! 🚀**

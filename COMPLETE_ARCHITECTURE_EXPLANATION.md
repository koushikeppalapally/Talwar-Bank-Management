# 🏦 Talwar Bank AI Agent - Complete Architecture & Working Explanation

## 📋 Table of Contents
1. [System Overview](#system-overview)
2. [Technology Stack](#technology-stack)
3. [Architecture Diagram](#architecture-diagram)
4. [Data Flow](#data-flow)
5. [Backend Explanation](#backend-explanation)
6. [Frontend Explanation](#frontend-explanation)
7. [Data Sources](#data-sources)
8. [How It Works Step-by-Step](#how-it-works-step-by-step)
9. [Code Breakdown](#code-breakdown)

---

## 🎯 System Overview

**Talwar Bank AI Agent** is an intelligent banking assistant that helps admins and managers analyze banking data, generate reports, and answer queries using **Google Gemini AI**.

### Key Features:
- 🤖 **AI-Powered Chat**: Natural language queries about banking data
- 📊 **Report Generation**: Dynamic report creation from live data
- 🔍 **Data Analysis**: Transaction, customer, branch analytics
- 👥 **Role-Based Access**: Admin and Manager specific responses
- 💾 **Real-Time Data**: Fetches latest data from localStorage

---

## 🛠️ Technology Stack

### Backend (Python)
```
Language: Python 3.8+
Framework: FastAPI (REST API)
AI Model: Google Gemini 2.5 Flash
Server: Uvicorn (ASGI server)
```

**Dependencies:**
- `fastapi==0.115.0` - Modern web framework for APIs
- `uvicorn==0.30.0` - Lightning-fast ASGI server
- `python-dotenv==1.0.1` - Environment variable management
- `pydantic==2.8.0` - Data validation using Python type hints
- `google-generativeai==0.7.2` - Google Gemini AI SDK

### Frontend (React)
```
Language: JavaScript (JSX)
Framework: React 18
Build Tool: Vite
Styling: Tailwind CSS
Routing: React Router DOM
```

**Key Libraries:**
- React (UI components)
- React Router (navigation)
- Tailwind CSS (styling)
- LocalStorage API (data persistence)

---

## 🏗️ Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER INTERFACE                          │
│                    (React Frontend - Vite)                      │
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐        │
│  │ Admin Panel  │  │Manager Panel │  │  Talwar AI   │        │
│  │  Dashboard   │  │  Dashboard   │  │   Chatbot    │        │
│  └──────────────┘  └──────────────┘  └──────────────┘        │
│                                              │                  │
│                                              │ User Query       │
└──────────────────────────────────────────────┼─────────────────┘
                                               │
                                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                      BROWSER STORAGE                            │
│                      (localStorage)                             │
│                                                                 │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐         │
│  │ branches │ │customers │ │transactions│ │ services │         │
│  │  .json   │ │  .json   │ │   .json    │ │  .json   │         │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘         │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐                       │
│  │  users   │ │ reports  │ │  access  │                       │
│  │  .json   │ │  .json   │ │Requests  │                       │
│  └──────────┘ └──────────┘ └──────────┘                       │
└──────────────────────────────────────────────────────────────────┘
                                               │
                                               │ Fetch All Data
                                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                    FRONTEND API LAYER                           │
│                      (api.js / TalwarAI.jsx)                    │
│                                                                 │
│  • Reads all data from localStorage                            │
│  • Packages data into JSON payload                             │
│  • Sends HTTP POST request to backend                          │
└──────────────────────────────────────────────┼─────────────────┘
                                               │
                                               │ HTTP POST
                                               │ localhost:8000/api/chatbot/chat
                                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                    PYTHON BACKEND                               │
│                    (FastAPI - main.py)                          │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │  1. Receive Request                                       │ │
│  │     • User message                                        │ │
│  │     • All banking data (transactions, customers, etc.)    │ │
│  │     • User role (admin/manager)                           │ │
│  └──────────────────────────────────────────────────────────┘ │
│                           │                                     │
│                           ▼                                     │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │  2. Build Context Prompt                                  │ │
│  │     • Format all data into readable text                  │ │
│  │     • Calculate analytics (totals, counts, etc.)          │ │
│  │     • Add AI instructions for report generation           │ │
│  └──────────────────────────────────────────────────────────┘ │
│                           │                                     │
│                           ▼                                     │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │  3. Combine Context + User Query                          │ │
│  │     full_prompt = context + user_message                  │ │
│  └──────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────┼─────────────────┘
                                               │
                                               │ Send Prompt
                                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                    GOOGLE GEMINI AI                             │
│                    (gemini-2.5-flash)                           │
│                                                                 │
│  • Analyzes banking data                                       │
│  • Generates intelligent responses                             │
│  • Creates custom reports                                      │
│  • Calculates metrics and insights                             │
└──────────────────────────────────────────────┼─────────────────┘
                                               │
                                               │ AI Response
                                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                    PYTHON BACKEND                               │
│                    (Response Processing)                        │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │  4. Sanitize Response                                     │ │
│  │     • Remove Markdown formatting                          │ │
│  │     • Clean bullet points                                 │ │
│  │     • Format for readability                              │ │
│  └──────────────────────────────────────────────────────────┘ │
│                           │                                     │
│                           ▼                                     │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │  5. Return JSON Response                                  │ │
│  │     {                                                     │ │
│  │       "response": "AI answer",                            │ │
│  │       "timestamp": "2025-10-29T..."                       │ │
│  │     }                                                     │ │
│  └──────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────┼─────────────────┘
                                               │
                                               │ HTTP Response
                                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                    FRONTEND (React)                             │
│                    Display AI Response                          │
│                                                                 │
│  • Receives AI response                                        │
│  • Displays in chat interface                                  │
│  • Shows timestamp                                             │
│  • Ready for next query                                        │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔄 Data Flow

### Step-by-Step Flow:

1. **User Opens Chatbot** → TalwarAI.jsx component renders
2. **User Types Query** → "Show me today's transactions"
3. **Frontend Fetches Data** → Reads all JSON data from localStorage
4. **HTTP POST Request** → Sends to `http://localhost:8000/api/chatbot/chat`
5. **Backend Receives** → FastAPI endpoint `/api/chatbot/chat`
6. **Context Building** → Formats data into AI-readable prompt
7. **AI Processing** → Google Gemini analyzes data and generates response
8. **Response Cleaning** → Removes Markdown, formats text
9. **Return to Frontend** → JSON response with AI answer
10. **Display to User** → Shows in chat interface

---

## 🐍 Backend Explanation (Python)

### File: `backend/main.py`

#### 1. **Imports & Setup**
```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import google.generativeai as genai
from dotenv import load_dotenv
```

**What it does:**
- `FastAPI` - Creates REST API server
- `CORSMiddleware` - Allows React frontend to communicate with backend
- `google.generativeai` - Google Gemini AI SDK
- `dotenv` - Loads API key from .env file

#### 2. **CORS Configuration**
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

**Why needed:**
- React runs on port 5173 (Vite)
- Backend runs on port 8000
- CORS allows cross-origin requests between different ports

#### 3. **Google Gemini Initialization**
```python
GOOGLE_API_KEY = os.getenv("GOOGLE_AI_API_KEY")
genai.configure(api_key=GOOGLE_API_KEY)
model = genai.GenerativeModel('gemini-2.5-flash')
```

**What it does:**
- Loads API key from `.env` file
- Configures Gemini AI client
- Uses `gemini-2.5-flash` model (fast, efficient)

#### 4. **Request/Response Models**
```python
class ChatRequest(BaseModel):
    message: str
    transactions: list = []
    customers: list = []
    users: list = []
    branches: list = []
    reports: list = []
    services: list = []
    accessRequests: list = []
    user_role: str = "admin"
```

**Purpose:**
- Defines what data frontend sends to backend
- Validates incoming data structure
- Ensures type safety

#### 5. **Context Building Function**
```python
def build_context_prompt(data: ChatRequest) -> str:
    # Calculate analytics
    total_transactions = len(data.transactions)
    total_amount = sum([...])
    
    # Build AI prompt with data
    context = f"""
    You are Talwar AI, a banking assistant...
    
    AVAILABLE DATA:
    - Users: {len(data.users)}
    - Transactions: {len(data.transactions)}
    ...
    """
    return context
```

**What it does:**
- Takes all banking data from frontend
- Calculates quick analytics (totals, counts)
- Formats data into readable text for AI
- Adds instructions for AI behavior
- Returns complete prompt

#### 6. **Main Chat Endpoint**
```python
@app.post("/api/chatbot/chat")
async def chat(request: ChatRequest):
    # Build context
    context_prompt = build_context_prompt(request)
    
    # Combine with user query
    full_prompt = f"{context_prompt}\n\nUser Question: {request.message}"
    
    # Call Gemini AI
    response = model.generate_content(full_prompt)
    
    # Clean and return
    ai_response = sanitize_response(response.text)
    return ChatResponse(response=ai_response, timestamp=...)
```

**Flow:**
1. Receives user message + all data
2. Builds context prompt
3. Sends to Gemini AI
4. Gets AI response
5. Cleans formatting
6. Returns to frontend

#### 7. **Response Sanitization**
```python
def sanitize_response(response: str) -> str:
    # Remove Markdown
    response = response.replace("**", "")  # Bold
    response = response.replace("##", "")  # Headers
    response = response.replace("`", "")   # Code
    
    # Format bullets
    response = re.sub(r'\* ', r'\n• ', response)
    
    return response.strip()
```

**Why needed:**
- AI returns Markdown formatting
- Frontend displays plain text
- Removes unnecessary formatting
- Makes response clean and readable

---

## ⚛️ Frontend Explanation (React)

### File: `frontend/src/components/TalwarAI.jsx`

#### 1. **Component State**
```javascript
const [isOpen, setIsOpen] = useState(false)  // Chat window open/closed
const [messages, setMessages] = useState([...])  // Chat history
const [inputValue, setInputValue] = useState('')  // User input
const [isLoading, setIsLoading] = useState(false)  // Loading state
```

#### 2. **Send Message Handler**
```javascript
const handleSendMessage = async () => {
    // 1. Add user message to chat
    const userMessage = { text: messageText, sender: 'user' }
    setMessages(prev => [...prev, userMessage])
    
    // 2. Fetch ALL data from localStorage
    const transactions = JSON.parse(localStorage.getItem('transactions') || '[]')
    const customers = JSON.parse(localStorage.getItem('customers') || '[]')
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const branches = JSON.parse(localStorage.getItem('branches') || '[]')
    const reports = JSON.parse(localStorage.getItem('reports') || '[]')
    const services = JSON.parse(localStorage.getItem('services') || '[]')
    const accessRequests = JSON.parse(localStorage.getItem('accessRequests') || '[]')
    
    // 3. Send to backend
    const response = await fetch('http://localhost:8000/api/chatbot/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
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
    
    // 4. Display AI response
    const data = await response.json()
    const botResponse = { text: data.response, sender: 'bot' }
    setMessages(prev => [...prev, botResponse])
}
```

**Key Points:**
- Fetches FRESH data every time (ensures latest data)
- Sends ALL banking data to backend
- Includes user role for personalized responses
- Displays response in chat interface

#### 3. **Chat UI Components**
```javascript
// Chatbot Button
<button onClick={() => setIsOpen(true)}>
    Talwar AI
</button>

// Chat Modal
{isOpen && (
    <div className="chat-modal">
        {/* Header */}
        <div className="header">Talwar AI</div>
        
        {/* Messages */}
        <div className="messages">
            {messages.map(msg => (
                <div className={msg.sender}>
                    {msg.text}
                </div>
            ))}
        </div>
        
        {/* Input */}
        <input 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
        />
    </div>
)}
```

---

## 💾 Data Sources

### Where Data Comes From:

#### 1. **Initial Data (JSON Files)**
Location: `frontend/src/data/`

Files:
- `branches.json` - Branch information
- `customers.json` - Customer accounts
- `transactions.json` - Transaction records
- `users.json` - Admin/Manager users
- `services.json` - Banking services
- `reports.json` - Generated reports
- `accessRequests.json` - Access requests

#### 2. **localStorage (Browser Storage)**
```javascript
// Data is loaded into localStorage on app start
localStorage.setItem('branches', JSON.stringify(branchesData))
localStorage.setItem('customers', JSON.stringify(customersData))
// ... etc
```

**Why localStorage?**
- Fast access (no network calls)
- Persists across page refreshes
- Simulates a database for demo purposes
- Easy to update and query

#### 3. **Data Initialization**
File: `frontend/src/utils/initializeLocalStorage.js`

```javascript
export function initializeLocalStorage() {
    // Load branches.json
    import branchesData from '../data/branches.json'
    localStorage.setItem('branches', JSON.stringify(branchesData))
    
    // Load customers.json
    import customersData from '../data/customers.json'
    localStorage.setItem('customers', JSON.stringify(customersData))
    
    // ... load all other data files
}
```

**When it runs:**
- On app startup (`main.jsx`)
- Only if data doesn't exist
- Doesn't overwrite existing data

---

## 🔍 How It Works Step-by-Step

### Example: User asks "Show me today's transactions"

#### Step 1: User Types Query
```
User: "Show me today's transactions"
```

#### Step 2: Frontend Fetches Data
```javascript
const transactions = JSON.parse(localStorage.getItem('transactions'))
// Result: Array of 10 transaction objects
```

#### Step 3: Send to Backend
```javascript
fetch('http://localhost:8000/api/chatbot/chat', {
    body: JSON.stringify({
        message: "Show me today's transactions",
        transactions: [...10 transactions...],
        customers: [...10 customers...],
        // ... all other data
    })
})
```

#### Step 4: Backend Builds Context
```python
context = """
You are Talwar AI...

TRANSACTIONS DATA:
- {'id': 'txn_001', 'amount': 15000, 'date': '2025-10-29', ...}
- {'id': 'txn_002', 'amount': 25000, 'date': '2025-10-29', ...}
...

User Question: Show me today's transactions
"""
```

#### Step 5: AI Processes
```
Gemini AI analyzes:
- Understands "today's transactions" means date = 2025-10-29
- Filters transactions by date
- Formats response with details
```

#### Step 6: AI Response
```
Today's Transactions (October 29, 2025):

• Transaction #TXN0000001
  From: 1234567890001
  To: 1234567890002
  Amount: ₹15,000
  Status: Completed
  Time: 14:30:00

• Transaction #TXN0000002
  From: 1234567890003
  To: 1234567890004
  Amount: ₹25,000
  Status: Completed
  Time: 15:45:00

Total: 2 transactions, ₹40,000
```

#### Step 7: Display to User
```javascript
setMessages([
    ...previousMessages,
    {
        id: 3,
        text: "Today's Transactions...",
        sender: 'bot',
        timestamp: new Date()
    }
])
```

---

## 📝 Code Breakdown

### Backend Code Structure

```
backend/
├── main.py                 # Main FastAPI application
│   ├── FastAPI setup
│   ├── CORS configuration
│   ├── Gemini AI initialization
│   ├── Request/Response models
│   ├── build_context_prompt()    # Formats data for AI
│   ├── format_data()             # Formats lists
│   ├── sanitize_response()       # Cleans AI output
│   ├── /health endpoint          # Health check
│   ├── /api/chatbot/chat         # Main chat endpoint
│   └── /api/chatbot/status       # Status check
│
├── requirements.txt        # Python dependencies
├── .env                    # API key (GOOGLE_AI_API_KEY)
└── README.md              # Setup instructions
```

### Frontend Code Structure

```
frontend/src/
├── components/
│   └── TalwarAI.jsx              # Main chatbot component
│       ├── State management
│       ├── handleSendMessage()   # Sends query to backend
│       ├── Chat UI
│       └── Message display
│
├── data/                         # JSON data files
│   ├── branches.json
│   ├── customers.json
│   ├── transactions.json
│   ├── users.json
│   ├── services.json
│   ├── reports.json
│   └── accessRequests.json
│
├── utils/
│   └── initializeLocalStorage.js # Loads JSON to localStorage
│
├── api.js                        # API helper functions
│   ├── initializeData()
│   ├── login()
│   ├── register()
│   ├── getCurrentUser()
│   └── chatWithTalwarAI()        # Backend communication
│
└── App.jsx                       # Main app with routing
```

---

## 🔑 Key Technologies Explained

### 1. **FastAPI (Backend Framework)**
```python
@app.post("/api/chatbot/chat")
async def chat(request: ChatRequest):
    return ChatResponse(...)
```

**Why FastAPI?**
- Fast performance (async support)
- Automatic API documentation
- Type validation with Pydantic
- Easy to learn and use

### 2. **Google Gemini AI**
```python
model = genai.GenerativeModel('gemini-2.5-flash')
response = model.generate_content(prompt)
```

**Why Gemini?**
- Free tier available
- Fast response times
- Excellent at data analysis
- Supports long context (large data)

### 3. **React (Frontend Framework)**
```javascript
const [messages, setMessages] = useState([])
```

**Why React?**
- Component-based architecture
- Fast rendering with Virtual DOM
- Large ecosystem
- Easy state management

### 4. **localStorage (Data Storage)**
```javascript
localStorage.setItem('transactions', JSON.stringify(data))
const data = JSON.parse(localStorage.getItem('transactions'))
```

**Why localStorage?**
- No backend database needed
- Fast access
- Persists data
- Perfect for demos

---

## 🚀 How to Run

### Backend:
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python main.py
```

### Frontend:
```bash
cd frontend
npm install
npm run dev
```

### Access:
- Frontend: http://localhost:5173
- Backend: http://localhost:8000
- API Docs: http://localhost:8000/docs

---

## 🎯 Summary

### What the Agent Does:
1. **Receives** user queries about banking data
2. **Fetches** all data from localStorage
3. **Sends** data + query to Python backend
4. **Processes** with Google Gemini AI
5. **Returns** intelligent, data-driven responses
6. **Displays** in beautiful chat interface

### Languages Used:
- **Backend**: Python (FastAPI)
- **Frontend**: JavaScript (React)
- **AI**: Google Gemini API
- **Data**: JSON (localStorage)

### Data Flow:
```
JSON Files → localStorage → React Component → 
HTTP POST → Python Backend → Gemini AI → 
Response → React UI → User
```

---

## 📚 Additional Resources

- FastAPI Docs: https://fastapi.tiangolo.com
- Google Gemini: https://ai.google.dev
- React Docs: https://react.dev
- Vite Docs: https://vitejs.dev

---

**Created for Talwar Bank Project**
*Last Updated: October 29, 2025*

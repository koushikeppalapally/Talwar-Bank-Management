#!/usr/bin/env python3
r"""
🤖 Talwar AI Backend - Main Application File

This file contains the complete FastAPI backend for Talwar AI chatbot.
It integrates with Google Gemini API to provide intelligent banking assistance.

SETUP:
1. Install Python 3.8+
2. Create virtual environment: python -m venv venv
3. Activate it: venv\Scripts\activate (Windows)
4. Install dependencies: pip install -r requirements.txt
5. Add your Gemini API key to .env file
6. Run: python main.py

API Documentation: http://localhost:8000/docs
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import google.generativeai as genai
from datetime import datetime
import os
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

# Initialize FastAPI application
app = FastAPI(
    title="Talwar AI Backend",
    description="Banking AI Assistant Backend",
    version="1.0.0"
)

# Enable CORS (Cross-Origin Resource Sharing) for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",      # Vite dev server (default)
        "http://localhost:3000",      # Alternative React port
        "http://127.0.0.1:5173",      # Local development
        "http://127.0.0.1:3000",      # Alternative local
    ],
    allow_credentials=True,
    allow_methods=["*"],              # Allow all HTTP methods
    allow_headers=["*"],              # Allow all headers
)

# Initialize Google Generative AI (Gemini) Client
GOOGLE_API_KEY = os.getenv("GOOGLE_AI_API_KEY")
if not GOOGLE_API_KEY:
    raise ValueError("❌ GOOGLE_AI_API_KEY not found in .env file! Please add it.")

genai.configure(api_key=GOOGLE_API_KEY)
model = genai.GenerativeModel('gemini-2.5-flash')

# ============= REQUEST/RESPONSE MODELS =============

class ChatRequest(BaseModel):
    """What frontend sends to backend"""
    message: str                    # User's question
    transactions: list = []         # Banking data from localStorage
    customers: list = []
    users: list = []
    branches: list = []
    reports: list = []
    services: list = []
    accessRequests: list = []       # Access requests for approval
    user_role: str = "admin"        # admin or manager

class ChatResponse(BaseModel):
    """What backend sends to frontend"""
    response: str                   # AI's answer
    timestamp: str                  # When response was created

# ============= HELPER FUNCTIONS =============

def build_context_prompt(data: ChatRequest) -> str:
    """Convert localStorage data into readable context for AI with report generation capabilities"""
    
    # Calculate analytics for report generation
    total_transactions = len(data.transactions)
    total_amount = sum([float(t.get('amount', 0)) for t in data.transactions if isinstance(t.get('amount'), (int, float, str))]) if data.transactions else 0
    total_customers = len(data.customers)
    active_branches = len(data.branches)
    pending_requests = len([r for r in data.accessRequests if isinstance(r, dict) and r.get('status') == 'Pending'])
    approved_managers = len([u for u in data.users if isinstance(u, dict) and u.get('role') == 'Manager' and u.get('status') == 'Approved'])
    
    context = f"""
You are Talwar AI, a banking assistant for Talwar Bank with DATA ANALYSIS & REPORT GENERATION capabilities.

YOUR RESPONSIBILITIES:
1. Answer questions using provided banking data
2. GENERATE CUSTOM REPORTS when requested (by analyzing data, not just retrieving existing reports)
3. Provide financial analysis and insights
4. Calculate metrics and statistics
5. Create business summaries based on actual data

QUICK ANALYTICS (Pre-calculated for efficiency):
- Total Transactions: {total_transactions} transactions
- Total Transaction Volume: ₹{total_amount:,.0f}
- Total Customers: {total_customers}
- Active Branches: {active_branches}
- Pending Access Requests: {pending_requests}
- Approved Managers: {approved_managers}

AVAILABLE DATA SUMMARY:
- Users: {len(data.users)} total
- Transactions: {len(data.transactions)} total
- Customers: {len(data.customers)} total
- Branches: {len(data.branches)} total
- Services: {len(data.services)} total
- Stored Reports: {len(data.reports)} total (reference only)
- Access Requests: {len(data.accessRequests)} total

BANKING DATA DETAILS:

USERS DATA (All users in system):
{format_data(data.users, 20)}

TRANSACTIONS DATA (Recent transactions):
{format_data(data.transactions, 10)}

CUSTOMERS DATA:
{format_data(data.customers, 10)}

BRANCHES DATA:
{format_data(data.branches, 10)}

SERVICES DATA:
{format_data(data.services, 10)}

STORED REPORTS (For reference):
{format_data(data.reports, 5)}

ACCESS REQUESTS (Pending Approvals):
{format_data(data.accessRequests, 10)}

USER ROLE: {data.user_role}

REPORT GENERATION INSTRUCTIONS:
When asked to "generate", "create", "prepare", "analyze", "give updates" or similar verbs:
1. ANALYZE the actual data provided above
2. Calculate relevant metrics (totals, averages, percentages, trends)
3. Generate a CUSTOM report based on analysis
4. Include specific numbers from the data
5. Use professional banking terminology
6. Format with clear sections and bullet points
7. DO NOT just retrieve existing reports - CREATE NEW analysis

EXAMPLE REPORT FORMATS YOU CAN GENERATE:
- Daily Activity Reports (transactions processed, volume, new accounts)
- Branch Performance Reports (customer count, transaction volume, status)
- Customer Analysis Reports (total customers, active rate, average balance, churn)
- Manager Performance Reports (assigned branches, status, teams)
- Access Request Summary (pending approvals, status, details)
- Financial Summary Reports (total volume, transaction counts, growth)

RESPONSE GUIDELINES:
- Always analyze the PROVIDED DATA above
- Generate original insights, not pre-stored reports
- Include specific numbers, names, and amounts from the data
- For transaction queries: analyze amounts, dates, types, volumes
- For customer queries: provide customer details and metrics
- For branch queries: provide performance data and statistics
- For service queries: list available banking services
- For report generation: create custom analysis based on data
- For access request queries: show all pending approvals with details
- Be professional, clear, and concise
- Provide specific numbers with currency symbols (₹) where applicable
- Tailor responses based on user role (admin/manager)
- When listing items, show ALL of them, not just a limited count
- GENERATE REPORTS when specifically asked - don't just reference stored reports
"""
    return context

def format_data(data_list: list, max_items: int = 5) -> str:
    """Format list of data nicely for AI context - show all available data"""
    if not data_list:
        return "No data available"
    
    # Show ALL items if list is small, otherwise show up to max_items
    if len(data_list) <= max_items:
        formatted = "\n".join([f"- {str(item)}" for item in data_list])
    else:
        sample = data_list[:max_items]
        formatted = "\n".join([f"- {str(item)}" for item in sample])
        formatted += f"\n... and {len(data_list) - max_items} more items"
    
    return formatted

def sanitize_response(response: str) -> str:
    """Clean up AI response - remove Markdown and format for readability"""
    import re
    
    # Remove Markdown formatting
    response = response.replace("**", "")      # Remove bold (**text**)
    response = response.replace("__", "")      # Remove bold (__text__)
    response = response.replace("##", "")      # Remove heading (##)
    response = response.replace("# ", "")      # Remove heading (# )
    response = response.replace("`", "")       # Remove code formatting (`)
    response = response.replace("~", "")       # Remove strikethrough (~)
    
    # Format bullet points with proper line breaks
    # Convert various bullet formats to clean bullet points with newlines
    response = re.sub(r'(\n|^)\* ', r'\n• ', response, flags=re.MULTILINE)  # * bullets
    response = re.sub(r'(\n|^)\- ', r'\n• ', response, flags=re.MULTILINE)  # - bullets
    response = re.sub(r'(\n|^)• ', r'\n• ', response, flags=re.MULTILINE)   # Existing • bullets
    
    # Add line breaks after colons for better formatting (Key: Value -> Key:\n  Value)
    response = re.sub(r'(\w+):\s*([^\n•]+?)(?=\n•|$)', r'\1:\n  \2', response)
    
    # Clean up multiple consecutive newlines
    response = re.sub(r'\n\n+', r'\n', response)
    
    # Remove leading/trailing whitespace
    response = response.strip()
    
    return response

# ============= API ENDPOINTS =============

@app.get("/health")
async def health_check():
    """Check if backend is running"""
    return {"status": "healthy", "message": "Talwar AI Backend is running"}

@app.post("/api/chatbot/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """Main chat endpoint - receives message + data, returns AI response"""
    
    try:
        # Step 1: Build context from localStorage data
        context_prompt = build_context_prompt(request)
        
        # Step 2: Combine system context + user message
        full_prompt = f"{context_prompt}\n\nUser Question: {request.message}"
        
        # Step 3: Call Gemini AI using new SDK
        response = model.generate_content(full_prompt)
        
        # Step 4: Extract and clean response
        ai_response_text = response.text
        ai_response = sanitize_response(ai_response_text)
        
        # Step 5: Return to frontend
        return ChatResponse(
            response=ai_response,
            timestamp=datetime.now().isoformat()
        )
    
    except Exception as e:
        # If AI fails, return error message
        return ChatResponse(
            response=f"Sorry, I encountered an error: {str(e)}. Please check if your API key is valid.",
            timestamp=datetime.now().isoformat()
        )

@app.get("/api/chatbot/status")
async def get_status():
    """Check AI and API status"""
    return {
        "backend": "running",
        "ai_model": "gemini-pro",
        "timestamp": datetime.now().isoformat()
    }

if __name__ == "__main__":
    import uvicorn
    print("=" * 60)
    print("🤖 Talwar AI Backend Starting...")
    print("=" * 60)
    print("📍 Backend running at: http://localhost:8000")
    print("📚 API Docs at: http://localhost:8000/docs")
    print("❤️  Health Check at: http://localhost:8000/health")
    print("=" * 60)
    uvicorn.run(app, host="0.0.0.0", port=8000)

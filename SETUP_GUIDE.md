# Movie Recommendation System - Gemini AI Edition

## 📁 Project Structure

```
Movie recommendation system/
├── backend/          # Express.js backend using Google Gemini AI
│   ├── server.js     # Main server file (updated for Gemini)
│   ├── db.js
│   ├── models/
│   ├── package.json
│   └── .env          # ⚠️ Configure this with your Gemini API key!
└── frontend/
    └── frontend/     # React + Vite frontend
        ├── src/
        ├── package.json
        └── vite.config.js
```

## 🛠️ Setup Instructions

### 1. Backend Setup

**Port:** 5000 (default)  
**AI Service:** Google Gemini AI

#### Step 1: Get Gemini API Key
1. Visit: https://makersuite.google.com/app/apikey
   (or https://aistudio.google.com/app/apikey)
2. Click "Create API Key"
3. Copy your API key

#### Step 2: Configure .env file
Edit `backend/.env` and add your Gemini API key:
```env
GEMINI_API_KEY=your_actual_gemini_api_key_here
PORT=5000
```

#### Step 3: Install Dependencies (Already Done!)
```bash
cd backend
npm install
```

#### Step 4: Start Backend
```bash
cd backend
npm start
```

Backend will run on: **http://localhost:5000**

---

### 2. Frontend Setup

**Framework:** React + Vite  
**Default Port:** Likely 5173 (Vite default)

#### Install Dependencies (Already Done!)
```bash
cd frontend/frontend
npm install
```

#### Start Frontend
```bash
cd frontend/frontend
npm run dev
```

---

## 🔌 API Endpoints

### Backend API

**Base URL:** `http://localhost:5000`

#### 1. Health Check
- **Endpoint:** `GET /api/health`
- **Response:**
```json
{
  "status": "ok",
  "timestamp": "2026-01-05T15:20:00.000Z"
}
```

#### 2. Get Movie Recommendations (Main Endpoint)
- **Endpoint:** `POST /api/recommend`
- **Method:** POST
- **Content-Type:** application/json
- **Request Body:**
```json
{
  "userInput": "I love sci-fi movies with time travel and mind-bending plots"
}
```

**Validation Rules:**
- `userInput` is required and must be a string
- Cannot be empty
- Maximum 500 characters

**Success Response:**
```json
{
  "success": true,
  "recommendations": [
    {
      "title": "Inception",
      "year": "2010",
      "director": "Christopher Nolan",
      "genre": "Sci-Fi, Thriller",
      "reason": "Mind-bending plot with dream manipulation and nested realities"
    },
    {
      "title": "Interstellar",
      "year": "2014",
      "director": "Christopher Nolan",
      "genre": "Sci-Fi, Drama",
      "reason": "Time dilation concepts and space-time exploration"
    }
    // ... 3 more movies
  ],
  "timestamp": "2026-01-05T15:20:00.000Z"
}
```

**Error Response (400 - Bad Request):**
```json
{
  "error": "Bad Request",
  "message": "userInput is required and must be a string"
}
```

#### 3. Legacy Endpoint (Deprecated)
- **Endpoint:** `GET /api/movies?query={searchTerm}`
- **Status:** Returns 301 redirect message to use new endpoint

---

## 🧪 Test the API

### Test Health Check
```bash
curl http://localhost:5000/api/health
```

### Test Movie Recommendations (curl)
```bash
curl -X POST http://localhost:5000/api/recommend \
  -H "Content-Type: application/json" \
  -d "{\"userInput\": \"action movies with great car chases\"}"
```

### Test with PowerShell
```powershell
$body = @{
    userInput = "romantic comedies from the 90s"
} | ConvertTo-Json

Invoke-RestMethod -Uri http://localhost:5000/api/recommend -Method Post -Body $body -ContentType "application/json"
```

### Test with JavaScript/Fetch
```javascript
fetch('http://localhost:5000/api/recommend', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    userInput: 'horror movies with psychological twists'
  })
})
  .then(res => res.json())
  .then(data => {
    console.log(data.recommendations);
  });
```

---

## 🚀 Quick Start

1. **Configure Backend:**
   - Get Gemini API key from https://makersuite.google.com/app/apikey
   - Edit `backend/.env` and add your key

2. **Start Backend (Terminal 1):**
   ```bash
   cd backend
   npm start
   ```

3. **Start Frontend (Terminal 2):**
   ```bash
   cd frontend/frontend
   npm run dev
   ```

4. **Access the App:**
   - Frontend: Check terminal output (usually http://localhost:5173)
   - Backend: http://localhost:5000
   - Health Check: http://localhost:5000/api/health

---

## ✨ What Changed from Original Repo

1. **Replaced OMDb API with Google Gemini AI**
   - More intelligent, AI-powered recommendations
   - Personalized suggestions based on user preferences
   - No movie database limitations

2. **New API Structure**
   - Changed from `GET /api/movies` to `POST /api/recommend`
   - Better request validation
   - Structured JSON responses

3. **Enhanced Features**
   - Detailed movie information (title, year, director, genre, reason)
   - Context-aware recommendations
   - Better error handling

---

## 📝 Next Steps

1. ✅ Dependencies installed (backend & frontend)
2. ⚠️ **Add your Gemini API key to `backend/.env`**
3. 🚀 Start backend: `cd backend && npm start`
4. 🎬 Start frontend: `cd frontend/frontend && npm run dev`
5. 🎉 Test the movie recommendation system!

---

## 🔧 Troubleshooting

**Error: "GEMINI_API_KEY is not configured"**
- Make sure you've added your API key to `backend/.env`
- Restart the backend server after updating .env

**Backend won't start**
- Check if port 5000 is already in use
- Change the PORT in .env file if needed

**Frontend can't connect to backend**
- Make sure backend is running on http://localhost:5000
- Check CORS settings if deployed

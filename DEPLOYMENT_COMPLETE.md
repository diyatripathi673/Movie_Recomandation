# 🎬 Movie Recommendation System - Complete & Running!

## ✅ Successfully Deployed!

Your AI-powered Movie Recommendation System is now **fully operational** with Google Gemini AI integration!

---

## 🌐 Access Your Application

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000
- **Health Check:** http://localhost:5000/api/health

---

## 📸 Application Preview

![Movie Recommendation App Interface](file:///C:/Users/anujs/.gemini/antigravity/brain/fc2303aa-832e-4680-99f3-b64b10485586/initial_app_state_1767626859565.png)

---

## 🎯 What's Been Completed

### Backend (Express.js + Gemini AI)
- ✅ Replaced OMDb API with **Google Gemini AI**
- ✅ Implemented intelligent movie recommendations
- ✅ Added proper error handling and validation
- ✅ Created health check endpoint
- ✅ Running on **port 5000**

### Frontend (React + Vite)
- ✅ Completely redesigned UI for AI recommendations
- ✅ Modern, premium design with gradient effects
- ✅ Smooth animations and hover effects
- ✅ Responsive layout for all devices
- ✅ Real-time loading states
- ✅ Error handling with user-friendly messages
- ✅ Running on **port 5173**

---

## 🚀 How to Use

1. **Open the app:** http://localhost:5173

2. **Enter your movie preferences** in the input field, for example:
   - "I love sci-fi movies with time travel"
   - "Action movies with great car chases"
   - "Romantic comedies from the 90s"
   - "Horror movies with psychological twists"

3. **Click "Get Recommendations"** and wait for Gemini AI to analyze your preferences

4. **View 5 personalized movie recommendations** with:
   - Movie title
   - Year of release
   - Director name
   - Genre
   - Personalized reason why it matches your preference

---

## 🔌 API Documentation

### Base URL
```
http://localhost:5000
```

### Endpoints

#### 1. Health Check
**GET** `/api/health`

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2026-01-05T15:20:00.000Z"
}
```

---

#### 2. Get Movie Recommendations
**POST** `/api/recommend`

**Request Body:**
```json
{
  "userInput": "I love action movies with great stunts"
}
```

**Success Response:**
```json
{
  "success": true,
  "recommendations": [
    {
      "title": "Mad Max: Fury Road",
      "year": "2015",
      "director": "George Miller",
      "genre": "Action, Adventure",
      "reason": "Features some of the most incredible practical stunts in cinema history..."
    }
    // ... 4 more movies
  ],
  "timestamp": "2026-01-05T15:20:00.000Z"
}
```

**Error Response:**
```json
{
  "error": "Bad Request",
  "message": "userInput is required and must be a string"
}
```

---

## 🧪 Test the API Directly

### PowerShell Test
```powershell
$body = @{
    userInput = "I want thriller movies with unexpected plot twists"
} | ConvertTo-Json

Invoke-RestMethod -Uri http://localhost:5000/api/recommend -Method Post -Body $body -ContentType "application/json"
```

### cURL Test
```bash
curl -X POST http://localhost:5000/api/recommend \
  -H "Content-Type: application/json" \
  -d "{\"userInput\": \"I love animated movies with deep stories\"}"
```

---

## 📁 Project Structure

```
Movie recommendation system/
├── backend/
│   ├── server.js              # Express server with Gemini AI
│   ├── db.js                  # Database utilities
│   ├── models/                # Data models
│   ├── package.json           # Updated with @google/generative-ai
│   └── .env                   # Contains GEMINI_API_KEY
│
└── frontend/
    └── frontend/
        ├── src/
        │   ├── App.jsx        # Updated React component
        │   ├── App.css        # Modern premium design
        │   └── main.jsx
        ├── package.json
        └── vite.config.js
```

---

## 🔧 Running the Application

### Start Backend
```bash
cd backend
npm start
```
Server runs on: http://localhost:5000

### Start Frontend
```bash
cd frontend/frontend
npm run dev
```
App runs on: http://localhost:5173

---

## 🎨 Design Features

- **Modern UI** with gradient backgrounds
- **Smooth animations** on hover and interactions
- **Loading states** with spinner animations
- **Error handling** with clear user feedback
- **Responsive design** - works on mobile, tablet, and desktop
- **Card-based layout** for easy scanning
- **Numbered recommendations** for quick reference

---

## 💡 Example Queries to Try

1. "I love movies with strong female protagonists"
2. "Epic fantasy movies like Lord of the Rings"
3. "Mind-bending psychological thrillers"
4. "Feel-good family movies for Christmas"
5. "Classic noir films from the 1940s"
6. "Korean dramas with romance and comedy"
7. "Documentaries about space exploration"
8. "Superhero movies with dark themes"

---

## 🛠️ Technologies Used

### Backend
- Node.js
- Express.js
- Google Gemini AI (@google/generative-ai)
- Axios
- CORS
- dotenv

### Frontend
- React 18
- Vite
- Axios
- Modern CSS with gradients and animations

---

## ⚙️ Configuration

Edit `backend/.env` to configure:
```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=5000
```

Get your Gemini API key: https://makersuite.google.com/app/apikey

---

## 🎉 Success!

Your Movie Recommendation System is now live and ready to use! The AI-powered backend provides intelligent, context-aware movie suggestions based on user preferences, making it far superior to basic keyword-based search systems.

**Enjoy discovering new movies with AI! 🍿**

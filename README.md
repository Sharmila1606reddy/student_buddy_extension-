# 🚀 Student Buddy – Intelligent Learning Recommendation System

Student Buddy is a cloud-deployed Chrome Extension that provides AI-powered and rule-based personalized learning recommendations across multiple educational platforms.

It enhances user productivity by analyzing browsing context and delivering smart recommendations in real time.

---

## 🌍 Live Architecture

Chrome Extension  
⬇  
Render Cloud Backend (Node.js + Express)  
⬇  
MongoDB Atlas (User Memory & Profiling)  
⬇  
Google Gemini API (AI Ranking Engine)

---

## 🎯 Supported Platforms

- ✅ YouTube
- ✅ LeetCode
- ✅ HackerRank
- ✅ Coursera
- ✅ Udemy

---

## 🧠 Intelligent Recommendation Engine

Student Buddy uses a **Hybrid AI + Deterministic System**:

### 1️⃣ AI Layer (Gemini API)
- Context-aware ranking
- Personalized hints
- Strategy generation
- Smart similarity detection

### 2️⃣ Rule-Based Fallback Engine
- Deterministic ranking when AI is unavailable
- Topic graph expansion
- Skill progression detection
- Intelligent scoring mechanism

This ensures:
- No blank results
- High availability
- Production-grade reliability

---

## 💾 Persistent User Memory

Each user is assigned a unique ID.

User interactions are stored in MongoDB Atlas as:

```json
{
  "userId": "...",
  "weightedProfile": {
    "machine learning": 4,
    "dbms": 2,
    "python": 3
  }
}
This enables:

Personalized recommendations

Interest dominance detection

Adaptive ranking

☁️ Deployment
Backend

Hosted on Render (Cloud PaaS)

Auto deployment via GitHub

Environment variables secured

Auto restart & monitoring

Database

MongoDB Atlas (AWS Mumbai region)

Public IP access enabled for cloud backend

🔐 Security

No API keys stored in extension

All secrets stored in backend environment variables

MongoDB credentials secured

No local server dependency

🛠 Installation (For Users)
Method 1 – Load Unpacked (Recommended for Demo)

Download this repository as ZIP

Extract the folder

Open Chrome

Go to:

chrome://extensions

Enable Developer Mode

Click Load Unpacked

Select the extracted folder

Extension is now active.

⚙️ How It Works

User visits supported platform

Extension detects topic or problem context

Sends request to cloud backend

Backend:

Updates user profile

Runs AI ranking

Falls back to deterministic engine if needed

Returns structured recommendations

UI displays recommendations seamlessly

🔄 Updating
Backend Updates

Push to backend GitHub repository → Render auto redeploys → All users benefit automatically.

Extension Updates

Users must:

Pull latest version

Reload extension

📈 Future Enhancements

Rate limiting

Analytics dashboard

Admin monitoring

Chrome Web Store publication

Real-time recommendation optimization

Advanced user clustering
📜 License

This project is developed for educational and research purposes.
---

# ✅ After Adding README

Run:

```bash
git add README.md
git commit -m "Add professional README"
git push

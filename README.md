# 🌾 Kisan Saathi

A full-stack agritech platform that helps farmers make better crop decisions using real-time weather data, crop insights, and intelligent recommendation logic.

---

## 🚀 Features

- 🌦️ Real-time weather data integration (OpenWeatherMap API)
- 🌱 Crop recommendation system based on environmental conditions
- 📊 Intelligent decision-making logic (risk + trend analysis)
- 🧩 Microservices-inspired architecture
- 🔐 User authentication and profile support
- 🌍 Scalable backend using APIs and edge functions

---

## 🏗️ Tech Stack

### Frontend
- React (Vite)
- TypeScript
- Tailwind CSS

### Backend
- Edge Functions / Node.js
- REST APIs

### Database
- PostgreSQL (via Supabase)

### APIs
- OpenWeatherMap (weather data)
- RapidAPI (crop metadata)

---

## 🧠 Architecture Overview

- Frontend → API Layer → Services:
- Data Service (fetch weather + crop data)
- Processing Service (apply rules)
- Recommendation Service (output best crop)
- Notification Service (alerts)

## ⚙️ Setup & Run Locally

```bash
git clone https://github.com/Nandika-Gupta/Kisan-Saathi.git
cd Kisan-Saathi
npm install
npm run dev
```

## 📦 Deployment

- Deployed using Vercel.



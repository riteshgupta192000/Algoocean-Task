# 🐶 React + Node.js User Profile App

A simple full-stack app built with **React**, **Express**, and **Bootstrap** that demonstrates:

- ✅ Frontend form handling
- ✅ Backend API integration (POST & GET)
- ✅ Navigation with React Router
- ✅ Asynchronous data fetching
- ✅ Random dog image from public API
- ✅ `localStorage` fallback when backend is unavailable

---

## 📁 Project Structure

react-node-user-app/
├── backend/ # Node.js + Express API
│ ├── server.js
│ └── routes/
│ └── user.js
│
├── frontend/ # React app (Create React App or Vite)
│ ├── src/
│ │ ├── components/
│ │ │ ├── UserForm.jsx
│ │ │ └── DisplayUser.jsx
│ │ ├── api.js
│ │ ├── App.jsx
│ │ └── main.jsx
│ ├── public/
│ │ └── screenshot.png # optional
│ └── README.md



---

## 🚀 How to Run Locally

### 🔧 Backend Setup (Express.js)

```bash
cd server
npm install
npm start


Runs on http://localhost:5000



### 💻 Frontend Setup (React)

cd client 
npm install
npm start




✨ Features
👤 User Form (Homepage)
Input: First Name, Last Name, Date of Birth

On Submit:

Saves to backend (POST /api/user)

If backend is down, saves to localStorage

Redirects to display page

📄 Display Page (/display)
Loads user via GET /api/user or localStorage

Fetches a random dog image from dog.ceo API

Calculates age from DOB

Responsive card layout with Bootstrap

"Go Back" button to return to form

🌐 Public API Used
Dog Image API
https://dog.ceo/api/breeds/image/random

🧰 Tech Stack
Layer	Tech
Frontend	React, Axios, React Router, Bootstrap
Backend	Node.js, Express
UI	Bootstrap 5
Extras	localStorage fallback


📦 Optional Improvements
 Add form validation

 Deploy frontend (e.g., Netlify) and backend (e.g., Render)

 Auto-sync localStorage to backend when it comes back online

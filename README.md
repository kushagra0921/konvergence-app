# Konvergence 🕶️

**Konvergence** is a premium, cinematic anonymous feedback application. It allows users to create a private inbox, share a unique link, and receive honest, unfiltered thoughts securely. 

Built with an emphasis on strict privacy, backend security, and a distraction-free glassmorphism UI.

## ✨ Features
* **Cinematic Glassmorphism UI:** A highly polished, dark-mode-first interface using deep navy and warm amber accents.
* **100% Anonymous Submissions:** No IP logging, no browser fingerprinting. Feedback is completely untraceable.
* **Secure Authentication:** JWT-based session management with automatic expiration and encrypted passwords.
* **Abuse Protection:** Integrated rate-limiting (10-15 requests/window) to prevent spamming and brute-force attacks.
* **XSS Mitigation:** Incoming feedback is sanitized and stripped of malicious HTML tags.
* **Responsive Design:** Centered layouts that adapt flawlessly across mobile, tablet, and desktop viewports.

## 🛠️ Tech Stack
This project is a full-stack monorepo.

### Frontend
* React 18
* Vite
* Tailwind CSS v4
* TanStack Form & Router (Architecture based)

### Backend
* Node.js & Express
* MongoDB Atlas (Mongoose)
* JWT (JSON Web Tokens)
* Bcrypt (Password Hashing)
* Helmet & express-rate-limit (Security Hardening)

---

## 🚀 Local Development

### Prerequisites
* Node.js (v18+ recommended)
* A MongoDB Atlas Cluster URI

### 1. Setup Backend
```bash
cd backend
npm install
```

Create a `.env` file inside the `backend/` directory:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key
CLIENT_URL=http://localhost:5173
```

Start the backend server:
```bash
npm run dev
```

### 2. Setup Frontend
```bash
cd frontend
npm install
```

Start the frontend development server:
```bash
npm run dev
```

### 3. View the App
Open `http://localhost:5173` in your browser.

---

## 🛡️ Security Measures
* **Helmet.js** sets 15+ secure HTTP headers automatically.
* **Payload Limits** restrict incoming JSON bodies to `10kb` to prevent DoS attacks.
* **Rate Limiters** strictly cap authentication attempts and public feedback submissions per IP address.
* **Generic Error Handling** masks database structure and stack traces from public exposure.

## 📝 License
MIT License - Free to use and modify.

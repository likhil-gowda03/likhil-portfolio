# 💻 Full-Stack Developer Portfolio (Frontend)

Welcome to the repository for my personal portfolio website! This project is a modern, responsive, and accessible single-page application built to showcase my projects, skills, and experience as a Java Full Stack Developer.

Live Site: **[likhil-gowda-portfolio.netlify.app](https://likhil-gowda-portfolio.netlify.app)**

---

## 🎨 Features & Highlights

- **Modern & Premium Design**: Clean dark-mode aesthetic with vibrant gradient accents, hover effects, and subtle micro-animations.
- **Responsive Layout**: Fully optimized for mobile, tablet, and desktop viewports.
- **Accessibility (A11y)**:
  - Accessible `aria-labels` and `titles` on all social links and buttons.
  - Interactive mobile hamburger menu with full keyboard navigation support (`Enter`/`Space`) and dynamic `aria-expanded` state tracking.
  - Proper semantic HTML5 outline structure.
- **Performance Optimized**:
  - Scroll-event throttling on navigation, navbar transitions, and back-to-top actions for smooth rendering.
  - Image lazy loading (`loading="lazy"`) for all offscreen content to save bandwidth and speed up page load.
- **Live Form Validation**: Immediate visual feedback (error states, field-level notifications, regex email checks) on field blur and input.
- **REST API Integration**: Securely communicates with a custom Spring Boot backend API to process contact form submissions.

---

## 🛠️ Tech Stack

- **Structure**: HTML5
- **Styling**: Custom Vanilla CSS3 (Custom properties/variables, Flexbox, Grid, keyframe animations)
- **Logic**: Vanilla JavaScript (ES6+, Intersection Observer API)
- **Icons**: Font Awesome 6
- **Hosting**: Netlify (with Continuous Deployment from GitHub)

---

## 🔗 Architecture: Frontend-to-Backend

This repository contains the frontend static assets. The contact form connects to a dedicated **Spring Boot REST API** hosted on **Render** (via Docker):

```
[ User Browser ]
       │
       ├─► Loads Static Assets from Netlify CDN
       │
       └─► Form Submission (fetch request) ──► [ Spring Boot API on Render ] ──► [ Gmail SMTP ] ──► [ Inbox ]
```

The backend code is managed in a separate repository: **[portfolio-backend](https://github.com/likhil-gowda03/portfolio-backend)**

---

## 🚀 How to Run Locally

1. **Clone the repository**:
   ```bash
   git clone https://github.com/likhil-gowda03/likhil-portfolio.git
   cd likhil-portfolio
   ```
2. **Configure the API endpoint**:
   Open `script.js` and point the `API_BASE_URL` to your local backend server:
   ```javascript
   const API_BASE_URL = "http://localhost:8081";
   ```
3. **Open in browser**:
   Open `index.html` directly in your browser, or run a local server (e.g., Live Server extension in VS Code).

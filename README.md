# 📚 SREYAS - Premium eBook Store

![React](https://img.shields.io/badge/React-v19-blue) ![Vite](https://img.shields.io/badge/Vite-Rapid-yellow) ![Tailwind](https://img.shields.io/badge/Tailwind-CSS-cyan) ![Status](https://img.shields.io/badge/Status-Production%20Ready-green)

A modern, high-performance Single Page Application (SPA) designed to deliver a premium e-commerce experience. Built with **React 19** and **Vite**, this project mimics a full-stack application using advanced client-side state management.

## ✨ Key Features

This isn't just a static page. It's a "maxed out" interactive application:

*   **💎 Premium "Glassmorphism" UI**: A state-of-the-art design system featuring blur effects, smooth transitions, and a modern color palette.
*   **⚡ Instant Interactions**: Zero-latency Search and Category Filtering powered by responsive local data.
*   **🛒 Intelligent Cart System**: A fully persistent shopping cart (powered by `Zustand` & `LocalStorage`) that remembers your items even if you refresh or close the browser.
*   **🔐 Simulated Authentication**: A robust login flow that mimics real-world auth, maintaining user sessions across the app.
*   **🚀 Github Pages Ready**: Zero-config deployment pipeline built-in.

## 🛠️ Tech Stack

*   **Core**: React 19 + TypeScript + Vite
*   **Styling**: Tailwind CSS v4 + Lucide Icons
*   **Animations**: Framer Motion (Complex enter/exit animations)
*   **State Management**: Zustand (with Persist middleware)
*   **Router**: React Router DOM v7

## 🚀 Getting Started

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Start Development Server**
    ```bash
    npm run dev
    ```

3.  **Build for Production**
    ```bash
    npm run build
    ```

## 🌐 Deployment (GitHub Pages)

This project is configured for **automated deployment**.

1.  Push this code to a GitHub repository.
2.  Go to **Settings** > **Pages**.
3.  Under **Source**, select **GitHub Actions**.
4.  The included `.github/workflows/deploy.yml` will automatically build and deploy your site on every push to `main`!

---
*Created as part of the SDC Week 1 Project Evolution.*

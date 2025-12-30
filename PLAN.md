# Project Evolution Plan: Sreyas eBook Store 2.0

## 1. Vision
Transform the existing server-side Flask application into a **Modern, High-Performance Single Page Application (SPA)** that is fully deployable to **GitHub Pages**. The goal is to create a premium, "wow-factor" user experience that mimics a production-grade eCommerce platform.

## 2. Technical Architecture
To achieve GitHub Pages compatibility (static hosting), we will migrate from `Python/Flask/SQLite` to a **Headless Client-Side Architecture**:

*   **Frontend Check**: `React` (v19) + `Vite` for blazing fast performance.
*   **Styling**: `Tailwind CSS` + `Framer Motion` for premium animations and glassmorphism effects.
*   **Data**: 
    *   **Products**: Migrated from SQLite to a structured `JSON` or `TypeScript` config file.
    *   **Persistence**: `LocalStorage` / `Zustand` for Cart and User Session (keeps data after refresh).
*   **Deploy**: GitHub Actions workflow to auto-deploy to GitHub Pages on push.

## 3. Feature Upgrade Roadmap ("taking it max")
We can expand the current basic listing/auth into a full-featured app:

### Phase 1: Core Experience (The "Visual Upgrade")
*   **Dynamic Hero Section**: engaging landing page with 3D-like book covers or floating elements.
*   **Instant Search & Filtering**: Real-time filtering by Genre, Price, and Author (no page reloads).
*   **Interactive Cart**: Slide-out cart drawer with quantity adjustments and live total calculation.
*   **Glassmorphism UI**: Modern translucent cards, blur effects, and smooth hover states.

### Phase 2: Enhanced Functionality (The "App Feel")
*   **Simulated Auth**: A seamless login experience that accepts any input for demo purposes but stores the "session" locally.
*   **User Dashboard**: View "purchased" books (mocked), wishlists, and basic profile settings.
*   **Checkout Simulation**: A beautifully designed multi-step checkout form (Address -> Payment -> Success Confetti).
*   **Book Details Modal**: Quick-view books without leaving the listing page, with reviews and related suggestions.

### Phase 3: "The Extra Mile" (Backend-as-a-Service)
*   *Optional*: If you want real data persistence across devices, we can plug in **Firebase** (Google) or **Supabase**. Both have generous free tiers and work directly from the frontend (no backend code needed).
    *   Real User Auth (Google/GitHub Login).
    *   Real Comments/Reviews system.

## 4. Migration Strategy
1.  **Extract Data**: Export the current SQLite data (`books` table) into `src/data/books.ts`.
2.  **Scaffold**: Initialize `npm create vite@latest` in this folder.
3.  **Componentize**: Break down `home.html` into React Components (`BookCard`, `Navbar`, `CartDrawer`).
4.  **Style**: Apply the "Premium" design system.
5.  **Deploy**: Setup `gh-pages` branch.

## 5. Immediate Next Steps
*   Initialize the React project in this folder.
*   Setup the modern design system (Tailwind).
*   Mock the database.

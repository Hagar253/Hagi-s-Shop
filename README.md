# ❤️ Hagi's Shop

> **A Heartfelt Note:** The name **Hagi's Shop** is a tribute to the nickname my dad created for me. It adds a layer of personal history to this project.

Hagi's Shop is a premium e-commerce experience built with **Next.js 15**. It focuses on a calm, minimalist aesthetic using a curated pastel palette and high-end typography to showcase products with elegance.

---

## ✨ Key Features

* **Curated UI:** A clean aesthetic featuring calm, earthy tones (`#FFFBF0`, `#C2410C`, `#78350F`).
* **Dynamic Product Discovery:** Seamlessly browse categories and view detailed product pages.
* **Responsive Architecture:** Fully optimized for mobile, tablet, and desktop viewing.
* **State-Aware UI:** Custom loading animations and error states to keep the user informed.

---

## 🛠️ Technical Decisions

### 1. Why `fetch` over `Axios`?
For this project, I opted for the native **Web Fetch API** instead of Axios.
* **Next.js Integration:** Next.js extends `fetch` to provide built-in caching and revalidation features that are more native to the framework's server-side rendering.
* **Zero Dependencies:** It reduces the final bundle size by utilizing the browser's native capabilities.
* **Modern Standards:** Native `fetch` is now highly capable and handles JSON parsing and error headers efficiently in a modern environment.

### 2. Why **Zustand** over **Redux**?
Managing the shopping cart state required a solution that was both powerful and lightweight.
* **Less Boilerplate:** Zustand allows for a much cleaner store definition compared to Redux’s complex actions and reducers.
* **Performance:** It provides a simpler hook-based system that prevents unnecessary re-renders without complex selectors.


### 3. Clean Code & Reusable Components
To maintain a "DRY" (Don't Repeat Yourself) codebase, I abstracted key UI elements into reusable components:
* **`Navbar`**: Centralized navigation and real-time cart count used across the entire application for a consistent user experience.
* **`AddToCartButton`**: A smart component that handles its own "Success" state and logic, allowing it to be dropped into both the `ProductCard` and `ProductDetailsPage` with consistent behavior.

---

## 🎨 Design System

### Color Palette
The theme is built on "Calm & Earthy" tones to provide a relaxed, high-end shopping experience:
* **Background:** `#FFFBF0` (Soft Cream)
* **Primary Accent:** `#C2410C` (Burnt Orange)
* **Typography:** `#451A03` (Deep Cocoa)
* **Borders:** `#FEF3C7` (Light Amber)

### UX Feedback
* **Loading States:** Custom GIFs provide a smooth transition during data fetching.
* **Error Handling:** Illustrated error states with "Try Again" functionality to ensure the user is never stuck.

---

## Getting Started

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/yourusername/hagi-s-shop.git](https://github.com/yourusername/hagi-s-shop.git)
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Run the development server:**
    ```bash
    npm run dev
    ```
4.  **Build for production:**
    ```bash
    npm run build
    ```

---

## Deployment

The project is optimized for deployment on **Vercel**. 
* All development-only indicators (like the Next.js dev circle) are automatically removed in the production build.
* API routes are optimized for edge performance.

---

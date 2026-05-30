# Bilingual Web App (English & Bahasa Melayu)

A lightning-fast frontend application built with **Vite** and Vanilla JavaScript. It features a custom internationalization (i18n) setup that allows users to seamlessly toggle the website's language between English and Bahasa Melayu.

## ✨ Features
* **Instant Translation:** Swaps languages instantly without reloading the page.
* **Persistent Memory:** Uses `localStorage` to remember the user's preferred language across different pages and future visits.
* **Vite Powered:** Extremely fast hot-module reloading and optimized production builds.
* **Zero Dependencies for i18n:** Built entirely with standard JavaScript and JSON dictionaries.

---

## 🚀 Getting Started

### Prerequisites
You must have **Node.js** and **npm** installed on your computer. 
You can verify if they are installed by running these commands in your terminal:
\`\`\`bash
node -v
npm -v
\`\`\`

### 1. Installation
Clone this repository (or download the files) and navigate into the project folder. Then, install the required dependencies:
\`\`\`bash
npm install
\`\`\`

### 2. Running the Frontend (Development Server)
To start the Vite development server and view the website locally, run:
\`\`\`bash
npm run dev
\`\`\`
*The terminal will provide a local URL (usually `http://localhost:5173`). Click it to view the site in your browser.*

---

## 🗄️ Project Structure

\`\`\`text
translate-vite/
 ├── index.html           # The Home page
 ├── about.html           # The About page
 ├── src/
 │    ├── main.js         # The global JavaScript logic (handles translations)
 │    └── locales/        # Translation dictionaries
 │         ├── en.json    # English text
 │         └── ms.json    # Bahasa Melayu text
 ├── package.json         # Project dependencies and scripts
 └── vite.config.js       # Vite configuration (for GitHub Pages deployment)
\`\`\`

---

## 🛠️ Adding New Translations
To add new text to the website:
1. Open `src/locales/en.json` and `src/locales/ms.json`.
2. Add a new key-value pair to both files (e.g., `"contactTitle": "Contact Us"` and `"contactTitle": "Hubungi Kami"`).
3. In your HTML files, create an element with an ID that matches the key (e.g., `<h2 id="contactTitle"></h2>`).
4. Update `src/main.js` to look for that element and apply the text from the dictionary.

---

## 🔌 Running the Backend (If Applicable)
*Note: If you expand this project to include a full-stack backend (like an Express.js kitchen to serve this Vite dining room), you will run the backend in a separate terminal.*

1. Open a **new, separate terminal window**.
2. Navigate to your backend folder/directory.
3. Start the server using:
\`\`\`bash
node server.js
\`\`\`
*(Your frontend will remain running on `npm run dev` in your first terminal, while your backend runs on a different port in this second terminal).*
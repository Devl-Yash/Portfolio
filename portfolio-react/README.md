# React Developer Portfolio

A fast, clean, and minimal personal portfolio built with React & Vite. Specially designed for a 3rd-year BSc IT (Software Development) student learning the MERN stack.

## 🚀 How to Run Locally

1. Open a terminal / command prompt.
2. Navigate to this folder:
   ```bash
   cd C:\Users\LENOVO\.gemini\antigravity\scratch\portfolio-react
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
4. Open the local link in your browser (usually `http://localhost:5173`).

---

## ✏️ How to Easily Change Your Information

You **do NOT need to touch any complex React code**! 

All your information is stored in one single file:
👉 **`src/portfolioData.js`**

Open `src/portfolioData.js` to change:
- **Your Name & Bio**: Change `name`, `title`, and `bio`.
- **Contact Info**: Change `email`, `phone`, `location`, `github`, and `linkedin`.
- **Skills**: Add or remove any skills under `skills`.
- **Projects**: Add, delete, or modify projects in the `projects` array.
- **Certificates**: Add your certificates under `certificates`.
- **Education**: Update your college name, year, and subjects.

---

## 📄 Adding Your Resume
Place your resume file named `resume.pdf` inside the `public/` folder (`public/resume.pdf`). The "Resume" button will automatically download it.

---

## 🎨 Changing Colors
Colors and styling are located in:
👉 **`src/index.css`**

At the very top of `src/index.css` under `:root`, you can change the accent color or background colors in seconds.

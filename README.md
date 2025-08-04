# 🎯 Random Quote Generator

A modern, responsive Random Quote Generator built with **React** and **Tailwind CSS**. This app fetches inspirational quotes using the [API Ninjas Quotes API](https://api-ninjas.com/api/quotes) and allows users to generate new quotes on demand.

## 🚀 Features

* 🎨 Clean, modern UI with Tailwind CSS
* 🔄 Generate a new random quote with one click
* 📜 Displays quote text and author
* ⚡ Built with React functional components & hooks
* 🌐 Uses API Ninjas Quotes API for real-time quotes

## 📂 Project Structure

```
quote-generator-with-react/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Button.jsx
│   │   ├── DisplayTextBox.jsx
│   │   └── BgInteractiveCircle.jsx
│   │
│   ├── hooks/
│   │   └── useQuoteGenerate.js
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .env  # Environment variables (API key)
├── index.html
├── package.json
└── vite.config.js
```

## ⚙️ Setup & Installation

1. **Clone the Repository**

   ```bash
   git clone https://github.com/abhi-zero/quote-generator-with-react.git
   cd quote-generator-with-react
   ```

2. **Install Dependencies**

   ```bash
   npm install
   ```

3. **Add Your API Key**
   Create a `.env` file in the project root:

   ```env
   VITE_API_KEY=your_api_key_here
   ```

   > 🔑 Get your free API key at [API Ninjas](https://api-ninjas.com/register)

4. **Start Development Server**

   ```bash
   npm run dev
   ```

5. **Build for Production**

   ```bash
   npm run build
   ```

## 📸 Screenshot

![Preview](public/preview.png)

## 🌐 Deployment

This project can be easily deployed on [Netlify](https://www.netlify.com/) or [Vercel](https://vercel.com/).

### Deploying to Netlify

1. Build your project:

   ```bash
   npm run build
   ```
2. Deploy the `dist/` folder using Netlify.

## 🛠️ Technologies Used

* [React](https://reactjs.org/)
* [Vite](https://vitejs.dev/)
* [Tailwind CSS](https://tailwindcss.com/)
* [API Ninjas Quotes API](https://api-ninjas.com/api/quotes)

## ✨ Future Improvements

* Add category filter for quotes (e.g., inspirational, love, life)
* Add copy-to-clipboard functionality
* Add share-to-social-media buttons
* Animate quote transitions for smoother UI

## 👨‍💻 Author

Developed by **Abhinandan Bhatti**

---

⭐ If you like this project, give it a star on GitHub!

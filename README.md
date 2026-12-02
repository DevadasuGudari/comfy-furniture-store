# 🛋️ Comfy Furniture Store: React E-Commerce UI

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React">
  <img src="https://img.shields.io/badge/Vite-Build_Tool-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/React_Router-6-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white" alt="React Router">
  <img src="https://img.shields.io/badge/Context_API-State-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="Context API">
  <img src="https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
</p>

<p align="center">
  <strong>A responsive furniture shopping website built with React, React Router and Context API.</strong>
</p>

<p align="center">
  🏠 Home &nbsp;•&nbsp;
  🛍️ Products &nbsp;•&nbsp;
  📄 Product Details &nbsp;•&nbsp;
  🛒 Cart &nbsp;•&nbsp;
  ℹ️ About
</p>

---

## 🛋️ About Comfy Furniture Store

**Comfy Furniture Store** is a front-end web application developed using **React** and **Vite**. It lets users browse sofas, chairs, tables and beds, see real prices and colours, and add items to their cart.

Users can:

- 🏠 Open the Home page and see featured products
- 🛍️ Browse all products on the Products page
- 📄 Click a product to see full details
- 🛒 Add products to the cart (saved on the device)
- ℹ️ Read the About page with live stats and an autoplay product carousel
- 📱 Use the site on mobile, tablet, and desktop

This project shows how **React components, hooks, routing, and Context API** work together in one real application.

---

## 🎯 Project Highlights

| Feature | Description |
|---|---|
| 🧭 Navigation | Navbar and PageHero with React Router |
| 🛍️ Products | Product listing with price, company and colours |
| 📄 Product Details | Single product page with full description |
| 🛒 Cart | Add to cart, saved on the device |
| ℹ️ About Page | Story, live stats and autoplay carousel |
| 🎠 Carousel | Pauses on hover, touch and focus |
| ♿ Accessibility | Respects reduced-motion settings |
| 📱 Responsive | Works on all screen sizes |

---

# ✨ Features

## 👤 User Features

- Home, Products, Product Details, Cart and About pages
- Product cards with image, company, price and colours
- Add to cart from the products list and the carousel
- Cart saved on the device
- About page with real product and brand counts from the data
- Autoplay carousel on the About page (swipe or scroll, no arrows)
- Fully responsive user interface

## ⚛️ React Features Used

- Functional components (each in its own file)
- `useState` for local state like carousel pause
- `useEffect` for autoplay timer and data loading
- `useRef` to control the carousel scroll
- `useMemo` and `useCallback` for performance
- Context API for products and cart (`ProductsContext`, `CartContext`)
- `react-router-dom` for page navigation

---

# 🛠️ Technologies Used

## 🎨 Frontend

<p>
  <img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
</p>

## 🔧 Tools and Libraries

<p>
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white" alt="React Router">
  <img src="https://img.shields.io/badge/Font_Awesome-528DD7?style=for-the-badge&logo=fontawesome&logoColor=white" alt="Font Awesome">
  <img src="https://img.shields.io/badge/VS_Code-007ACC?style=for-the-badge&logo=visual-studio-code&logoColor=white" alt="VS Code">
  <img src="https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white" alt="Git">
  <img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub">
</p>

---

# 🏗️ Project Architecture

Comfy Furniture Store follows React's **component-based architecture**. Each part of the screen is a separate component, and shared data lives in Context.

```text
                    👤 USER
                      │
                      ▼
                 🚀 main.jsx
                      │
                      ▼
                  ⚛️ App.jsx
              (Routes + Layout)
                      │
      ┌───────────────┼────────────────┐
      ▼               ▼                ▼
  🧭 Navbar      📄 Pages          🦶 Footer
                      │
      ┌───────┬───────┼───────┬────────┐
      ▼       ▼       ▼       ▼        ▼
   🏠 Home  🛍️ Products  📄 Single  🛒 Cart  ℹ️ About
                      │
                      ▼
        🗂️ Context (ProductsContext + CartContext)
```

## 🧩 Main Parts

- **PageHero**: shows the page title and path
- **ProductsContext**: loads and shares product data
- **CartContext**: handles add to cart and saves it on the device
- **About**: story, stats and product carousel
- **ProductCarousel**: autoplay slider with pause on hover, touch and focus

---

# 🚀 Installation & Setup

Follow these steps to run the project on your computer.

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/DevadasuGudari/comfy-furniture.git
```

## 2️⃣ Go to the Project Folder

```bash
cd comfy-furniture
```

## 3️⃣ Install Dependencies

```bash
npm install
```

## 4️⃣ Start the Development Server

```bash
npm run dev
```

## 5️⃣ Open in Browser

```text
http://localhost:5173/
```

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run preview` | Previews the production build |

> **Requirement:** Node.js 18 or higher.

---

# 🎬 Example User Flow

```text
🚀 Open Site
      ↓
🏠 Home Page
      ↓
🛍️ Browse Products
      ↓
📄 Open a Product (price, colours, description)
      ↓
🛒 Add to Cart
      ↓
ℹ️ Visit About Page and Explore the Carousel
```

---

# 📸 Screenshots

Create a `screenshots` folder, add your images, and keep these names.

| 🏠 Home Page | 🛍️ Products Page |
|---|---|
| ![Home](screenshots/home.png) | ![Products](screenshots/products.png) |

| ℹ️ About Page | 🛒 Cart Page |
|---|---|
| ![About](screenshots/about.png) | ![Cart](screenshots/cart.png) |

---

# 🎯 Project Objectives

- Understand React component-based development
- Practice `useState`, `useEffect`, `useRef` and `useMemo`
- Share data with the Context API
- Implement page navigation using React Router
- Build an autoplay carousel without any library
- Build a clean, responsive e-commerce UI
- Gain practical front-end development experience

---

# 💡 What This Project Demonstrates

```text
HTML + CSS
    ↓
JavaScript (ES6)
    ↓
React Components
    ↓
Hooks (useState, useEffect, useRef)
    ↓
Context API (Products + Cart)
    ↓
Routing (react-router-dom)
    ↓
Responsive UI
```

---

# 🔮 Future Enhancements

- [ ] 🔐 User login and signup
- [ ] 🔎 Search and filters (company, colour, price)
- [ ] ❤️ Wishlist feature
- [ ] 💳 Checkout and payment
- [ ] ⏳ Loading skeletons
- [ ] 🌗 Dark and light theme toggle
- [ ] ☁️ Deploy to Vercel or Netlify

---

# 🌐 Deployment

You can deploy this project for free.

```bash
npm run build
```

Upload the `dist` folder to **Vercel**, **Netlify**, or **GitHub Pages**.

---

# 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a branch: `git checkout -b feature/new-feature`
3. Commit your changes: `git commit -m "Add new feature"`
4. Push the branch: `git push origin feature/new-feature`
5. Open a Pull Request

---

# 📚 Learning Resources

- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [React Router Documentation](https://reactrouter.com/)

---

# 👨‍💻 Author

## Gudari Devadasu

**Java Full Stack Student at AchieversIT, Bengaluru**

🎯 **Aspiring Full Stack Developer**

I enjoy building practical web applications, learning new technologies, and improving my skills through real-world projects.

### 💻 Skills Used

<p>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React">
  <img src="https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white" alt="Git">
  <img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub">
</p>

- GitHub: [@DevadasuGudari](https://github.com/DevadasuGudari)
- LinkedIn: [Gudari Devadasu](https://www.linkedin.com/in/gudari-devadasu-81141130a/)
- Email: gudaridevadasu@gmail.com

---

# 📄 License

This project is created for **educational and portfolio purposes**. You are free to modify and improve it for learning.

---

<p align="center">

## ⭐ If you like this project, please give the repository a star!

### 🛋️ Comfy Furniture Store: Learn • Build • Improve • Grow 🚀

</p>

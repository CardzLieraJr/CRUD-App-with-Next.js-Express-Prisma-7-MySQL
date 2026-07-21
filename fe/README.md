# CRUD Next.js Frontend

Frontend application for Product CRUD system built with **Next.js 16**, **React**, **Tailwind CSS**, and **Axios**.

This frontend connects to a Node.js + Express + Prisma + MySQL backend API.

---

## 🚀 Tech Stack

- Next.js 16 (App Router)
- React.js
- Tailwind CSS
- Axios
- JavaScript
- ESLint

---

## 📁 Project Structure

```
frontend/
│
├── app/
│ ├── products/
│ │ └── page.jsx
│ │
│ ├── layout.js
│ ├── page.js
│ └── globals.css
│
├── components/
│ ├── ProductForm.jsx
│ └── ProductTable.jsx
│
├── lib/
│ └── axios.js
│
├── package.json
├── next.config.js
└── README.md
```

---

# ⚙️ Installation

Clone the repository:

```bash
git clone git@github.com:CardzLieraJr/CRUD-App-with-Next.js-Express-Prisma-7-MySQL.git
```

---

Go to frontend folder:
cd fe

```
npm install
```

# 🔧 Environment Setup

Create a .env.local file:

```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

frontend/
│
├── .env.local
├── app/
├── components/
└── package.json

```

# ▶️ Run Development Server
Start Next.js:
```

npm run dev

```

Application will run:
```

http://localhost:3000

```

## 🔌 Backend API Connection

The frontend communicates with the backend using Axios.

Backend URL:
```

http://localhost:5000/api/products

```

```

| Method | Endpoint        | Description      |
| ------ | --------------- | ---------------- |
| GET    | `/products`     | Get all products |
| POST   | `/products`     | Create product   |
| PUT    | `/products/:id` | Update product   |
| DELETE | `/products/:id` | Delete product   |

```

# 📝 Features
```

Product List
• Display all products
• View product details
• Refresh product list

Create Product
• Add new product
• Form validation
• Submit data to API

Edit Product
• Select existing product
• Update product information
• Save changes

Delete Product
• Remove product from database

```

# 🖥️ UI Components

```

ProductForm

Responsible for:

• Creating products
• Updating products
• Handling form inputs

Example: components/ProductForm.jsx

ProductTable

Responsible for:

• Displaying products
• Edit button
• Delete button

Example: components/ProductTable.jsx

# 📦 Build For Production

```
Create production build:

npm run build
npm start
```

# 🔄 Development Flow

```
User
 |
 v
Next.js UI
 |
 v
Axios Request
 |
 v
Express API
 |
 v
Prisma ORM
 |
 v
MySQL Database
```

# 🐛 Common Issues

```
Check backend server: http://localhost:5000

Make sure .env.local contains: NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## CORS Error

```
Enable CORS in backend:

app.use(cors());

```

## Port Already Used

```
Change Next.js port:
```

# 👨‍💻 Author

```
Ricardo Liera Jr
Senior Full Stack Developer
```

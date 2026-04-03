# FARFETCH Clone — Frontend Final Project

A luxury fashion e-commerce app inspired by [Farfetch](https://www.farfetch.com), built with React + json-server.

## Requirements Covered

| Requirement | Implementation |
|---|---|
| Registration & Auth (hashed passwords) | bcryptjs hashing on backend, `/register` and `/login` endpoints |
| At least 3 tables | `users`, `products`, `orders` |
| One-to-many relation | User → Orders (userId in orders table) |
| Full CRUD operations | **Create**: products, orders, users (register) · **Read all**: products list, orders list, users list · **Read one**: product detail page · **Update**: edit product · **Delete**: products, orders, users |
| Routing | React Router v6 (7 routes + protected/admin routes) |
| Context | AuthContext for user state across all components |

## Tech Stack

- **Frontend**: React 18, React Router v6, Vite
- **Backend**: json-server + custom Express routes
- **Auth**: bcryptjs for password hashing

## Project Structure

```
farfetch-project/
├── backend/
│   ├── db.json          # Database (users, products, orders)
│   ├── server.js        # json-server + auth routes
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── components/
│   │   │   ├── Navbar.jsx + .css
│   │   │   ├── Footer.jsx + .css
│   │   │   ├── HomePage.jsx + .css
│   │   │   ├── ProductList.jsx + .css
│   │   │   ├── ProductDetail.jsx + .css
│   │   │   ├── ProductForm.jsx + .css
│   │   │   ├── ProductEdit.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── AuthPage.css
│   │   │   ├── OrdersPage.jsx + .css
│   │   │   └── AdminUsers.jsx + .css
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```

## Setup & Run

### 1. Backend

```bash
cd backend
npm install
npm start
```

Backend runs on http://localhost:3001

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on http://localhost:3000

## Demo Accounts

| Role | Email | Password |
|---|---|---|
| Admin | admin@farfetch.com | password |
| User | john@mail.com | password |

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /register | Register new user (password hashed) |
| POST | /login | Login with email + password |
| GET | /products | Get all products |
| GET | /products/:id | Get single product |
| POST | /products | Create product |
| PUT | /products/:id | Update product |
| DELETE | /products/:id | Delete product |
| GET | /orders?userId=X | Get user's orders |
| POST | /orders | Create order |
| DELETE | /orders/:id | Cancel order |
| GET | /users | Get all users (admin) |
| DELETE | /users/:id | Delete user (admin) |

## Pages

- **/** — Home (hero banner + featured products)
- **/shop** — All products with category filter
- **/products/:id** — Product detail + order button
- **/login** — Sign in
- **/register** — Create account
- **/orders** — My orders (protected)
- **/admin/products/new** — Add product (admin only)
- **/admin/products/:id/edit** — Edit product (admin only)
- **/admin/users** — User management (admin only)

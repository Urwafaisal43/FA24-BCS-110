# Web Technologies Lab Final - Limelight

Name: Urwa Faisal
Roll number: FA24-BCS-110

## My numbers

- N = 10 (last two digits of 110)
- P = (10 mod 5) + 8 = 8 products in the database
- S = (10 mod 4) + 4 = 6 products on one page
- L = (10 mod 6) + 2 = 6, so stock from 1 to 5 shows "Low stock"

## How to run

1. Start MongoDB.
2. Copy `.env.example` to a new file named `.env` and fill in the values:
   - `PORT`: port of the server (3000 if not set)
   - `MONGO_URI`: MongoDB connection string
   - `ADMIN_PASSWORD`: password for the admin login
   - `SESSION_SECRET`: secret text used to sign the session cookie
3. `npm install`
4. `npm run seed`
5. `npm start`
6. Open http://localhost:3000

## Routes

| Route | What it does |
|---|---|
| GET / | Home page with search, category, sort and pagination |
| GET /products/:id | One product |
| GET /admin/login | Admin login form |
| POST /admin/login | Checks the password and starts the admin session |
| POST /admin/logout | Destroys the session |
| GET /admin/products | Table of all products |
| GET /admin/products/new | Form for a new product |
| POST /admin/products | Creates a product |
| GET /admin/products/:id/edit | Form to edit a product |
| POST /admin/products/:id | Updates a product |
| POST /admin/products/:id/delete | Deletes a product |

## Files added or changed

- `app.js`, `db.js`, `seed.js`, `package.json`, `package-lock.json`
- `.gitignore`, `.env.example`, `README.md`
- `models/Product.js`
- `routes/shop.js`, `routes/admin.js`
- `middleware/requireAdmin.js`
- `views/index.ejs` (was `index.html`), `views/product.ejs` (was `product.html`)
- `views/404.ejs`, `views/500.ejs`
- `views/partials/header.ejs`, `views/partials/footer.ejs`
- `views/admin/login.ejs`, `views/admin/products.ejs`, `views/admin/form.ejs`
- `public/style.css` (moved from `style.css`, new styles added at the end)
- `public/images/` (moved from `images/`)

## AI tools used

- Claude

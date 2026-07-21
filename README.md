# CRUD Next.js + Express + Prisma 7 + MySQL

A full-stack CRUD application with a **Next.js** frontend and a
**Node.js + Express + Prisma 7 + MySQL** backend.

## Tech Stack

### Frontend

-   Next.js (App Router)
-   React
-   Tailwind CSS
-   Axios

### Backend

-   Node.js
-   Express.js
-   Prisma ORM 7
-   MySQL
-   dotenv
-   CORS
-   Nodemon

## Repository Structure

``` text
crud-nextjs/
│
├── frontend/
│   ├── app/
│   ├── components/
│   ├── public/
│   ├── package.json
│   └── ...
│
└── backend/
    ├── prisma/
    │   ├── migrations/
    │   └── schema.prisma
    ├── src/
    │   ├── generated/prisma/
    │   ├── controllers/
    │   ├── routes/
    │   ├── services/
    │   ├── prisma.js
    │   ├── app.js
    │   └── server.js
    ├── .env
    ├── prisma.config.ts
    └── package.json
```

## Prerequisites

-   Node.js 20+ (or newer supported version)
-   MySQL Server
-   npm

## Backend Setup

``` bash
cd backend
npm install
```

Create `.env`:

``` env
DATABASE_URL="mysql://root:root@localhost:3306/crud_nextjs"
PORT=5000
```

Generate Prisma client and migrate:

``` bash
npx prisma generate
npx prisma migrate dev --name init
```

Start backend:

``` bash
npm run dev
```

Backend runs at:

    http://localhost:5000

## Frontend Setup

``` bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

    http://localhost:3000

## API

  Method   Endpoint            Description
  -------- ------------------- ------------------
  GET      /api/products       Get all products
  POST     /api/products       Create product
  PUT      /api/products/:id   Update product
  DELETE   /api/products/:id   Delete product

## Prisma Schema

``` prisma
generator client {
  provider = "prisma-client"
  output   = "../src/generated/prisma"
}

datasource db {
  provider = "mysql"
}

model Product {
  id          Int      @id @default(autoincrement())
  name        String
  price       Float
  description String?
  createdAt   DateTime @default(now())
}
```

## Development Workflow

1.  Start MySQL.
2.  Start the backend.
3.  Start the frontend.
4.  Open http://localhost:3000.
5.  Test CRUD operations.

## Useful Commands

``` bash
# Generate Prisma client
npx prisma generate

# Create migration
npx prisma migrate dev --name <migration_name>

# Open Prisma Studio
npx prisma studio

# Check migration status
npx prisma migrate status

```

## License

For learning and development purposes.

## 👨‍💻 Author

```
Ricardo Liera Jr
Senior Full Stack Developer
```


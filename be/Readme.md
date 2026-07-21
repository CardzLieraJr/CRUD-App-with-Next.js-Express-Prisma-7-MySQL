# Backend Setup (Node.js + Express + Prisma 7 + MySQL)

A REST API backend using **Express.js**, **Prisma ORM 7**, and
**MySQL**.

## Technology Stack

-   Node.js
-   Express.js
-   Prisma ORM 7
-   MySQL / MariaDB
-   dotenv
-   CORS
-   Nodemon

## 1. Create the Backend Project

``` bash
cd ..
mkdir backend
cd backend
npm init -y
```

## 2. Install Dependencies

``` bash
npm install express cors dotenv prisma @prisma/client
npm install @prisma/adapter-mariadb mariadb
npm install --save-dev nodemon
npx prisma init
```

## 3. Configure Environment Variables

Create `.env`

``` env
DATABASE_URL="mysql://root:root@localhost:3306/crud_nextjs"
PORT=5000
```

## 4. Configure Prisma 7

### prisma/schema.prisma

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

### prisma.config.ts

``` ts
import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  datasource: { url: process.env.DATABASE_URL! }
});
```

## 5. Generate Client & Migrate

``` bash
npx prisma generate
npx prisma migrate dev --name init
```

## 6. Create src/prisma.js

``` js
const { PrismaClient } = require("./generated/prisma");
const { PrismaMariaDb } = require("@prisma/adapter-mariadb");

const adapter = new PrismaMariaDb({
  host: "localhost",
  user: "root",
  password: "root",
  database: "crud_nextjs",
  connectionLimit: 5,
});

module.exports = new PrismaClient({ adapter });
```

## 7. Project Structure

``` text
backend/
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

## 8. package.json

``` json
{
  "scripts": {
    "dev": "nodemon src/server.js",
    "start": "node src/server.js"
  }
}
```

## 9. Run

``` bash
npm run dev
```

Expected:

``` text
Server running on port 5000
```

## 10. API

  Method   Endpoint
  -------- -------------------
  GET      /api/products
  POST     /api/products
  PUT      /api/products/:id
  DELETE   /api/products/:id

## Useful Commands

``` bash
npx prisma generate
npx prisma migrate dev --name init
npx prisma migrate status
npx prisma studio
```

## Notes

-   Start MySQL before running the backend.
-   Run `npx prisma generate` after editing `schema.prisma`.
-   Run a new migration whenever the schema changes.


## 👨‍💻 Author

```
Ricardo Liera Jr
Senior Full Stack Developer
```

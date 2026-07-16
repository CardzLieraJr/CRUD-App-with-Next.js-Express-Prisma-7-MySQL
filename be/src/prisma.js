const { PrismaClient } = require("@prisma/client");
const { PrismaMariaDb } = require("@prisma/adapter-mariadb");
require("dotenv").config();

const adapter = new PrismaMariaDb({
    host: "localhost",
    user: "root",
    password: "root",
    database: "crud_nextjs",
    connectionLimit: 5,
});

const prisma = new PrismaClient({
    adapter,
});

module.exports = prisma;
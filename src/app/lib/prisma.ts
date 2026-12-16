import { PrismaClient } from "../../../generated/prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const adapter = new PrismaMariaDb({
  host: "localhost",
  user: "alice",
  password: process.env.MYSQL_PASSWORD,
  database: "alice_shop",
  port: 3306,
});

const prisma = new PrismaClient({ adapter });

export default prisma;

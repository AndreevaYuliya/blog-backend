import { DataSource } from "typeorm";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { User } from "../entity/User.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export const AppDataSource = new DataSource({
  type: "postgres",
  host: "localhost",
  port: 5432,
  username: "postgres",
  password: "postgres",
  database: "lesson13",
  synchronize: false,
  logging: true,
  entities: [User],
  subscribers: [],
  migrations: [join(__dirname, "../migrations/*.{ts,js}")],
});

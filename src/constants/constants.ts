import { fileURLToPath } from "url";
import path from "path";

export const __filename = fileURLToPath(
  new URL("../data/users.json", import.meta.url),
);

export const __dirname = path.dirname(__filename);
export const usersFilePath = path.join(__dirname, "users.json");


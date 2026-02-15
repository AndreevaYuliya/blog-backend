import { readFile, writeFile } from "fs/promises";
import type { User } from "../models/user.ts";
import { usersFilePath } from "../constants/constants.ts";

export async function readUsers(): Promise<User[]> {
  try {
    const data = await readFile(usersFilePath, "utf-8");

    return JSON.parse(data) as User[];
  } catch (err: unknown) {
    const error = err as NodeJS.ErrnoException;

    if (error.code === "ENOENT") {
      return [];
    }

    throw error;
  }
}

export async function writeUsers(users: User[]): Promise<void> {
  const data = JSON.stringify(users, null, 2);

  await writeFile(usersFilePath, data, "utf-8");
}


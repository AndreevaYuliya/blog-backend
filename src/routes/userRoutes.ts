import { Router, type Request, type Response } from "express";
import { readUsers, writeUsers } from "../utils/userRepository.ts";
import type { User } from "../models/user.ts";

export const userRoutes = Router();

userRoutes.get("/", async (_req: Request, res: Response) => {
  const users = await readUsers();

  res.json(users);

  console.log("Users endpoint was called", users);
});

userRoutes.post("/", async (req: Request, res: Response) => {
  const { user, email } = req.body ?? {};

  if (!user || !email) {
    return res.status(400).json({ error: "Required: { user, email }" });
  }

  const users = await readUsers();

  const newUser: User = {
    id: Math.floor(Math.random() * 1000),
    name: user,
    email: email,
  };

  users.push(newUser);

  await writeUsers(users);

  res.status(201).json(newUser);
});

userRoutes.patch("/:id", async (req: Request, res: Response) => {
  const { id } = req.params;
  const { user, email } = req.body ?? {};

  const users = await readUsers();

  const userIndex = users.findIndex((u) => u.id === Number(id));

  if (userIndex === -1 || !users[userIndex]) {
    return res.status(404).json({ error: "User not found" });
  }

  const existingUser = users[userIndex];

  const updatedUser: User = {
    ...existingUser,
    id: existingUser.id,
    name: user ?? existingUser.name,
    email: email ?? existingUser.email,
  };

  users[userIndex] = updatedUser;

  await writeUsers(users);

  res.json(updatedUser);
});

userRoutes.delete("/:id", async (req: Request, res: Response) => {
  const { id } = req.params;

  const users = await readUsers();

  const userIndex = users.findIndex((u) => u.id === Number(id));

  if (userIndex === -1 || !users[userIndex]) {
    return res.status(404).json({ error: "User not found" });
  }

  const [deletedUser] = users.splice(userIndex, 1);

  await writeUsers(users);

  res.json(deletedUser);
});


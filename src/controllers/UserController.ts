import "reflect-metadata";
import {
  Get,
  Param,
  Post,
  Body,
  JsonController,
  Patch,
  Delete,
} from "routing-controllers";

import { readUsers, writeUsers } from "../utils/userRepository.ts";
import type { User } from "../models/user.ts";
import type { CreateUserDto, UpdateUserDto } from "../dto/user.dto.ts";

@JsonController("/users")
export class UserController {
  @Get("/")
  async getAll() {
    const users = await readUsers();

    return users;
  }

  @Post("/")
  async create(@Body() body: CreateUserDto) {
    const existingUsers = await readUsers();

    const newUser = {
      id: Math.floor(Math.random() * 1000),
      name: body.user,
      email: body.email,
    };

    existingUsers.push(newUser);

    await writeUsers(existingUsers);

    return newUser;
  }

  @Patch("/:id")
  async update(@Param("id") id: number, @Body() body: UpdateUserDto) {
    const users = await readUsers();

    const userIndex = users.findIndex((u) => u.id === Number(id));

    if (userIndex === -1 || !users[userIndex]) {
      throw new Error("User not found");
    }

    const existingUser = users[userIndex];

    const updatedUser: User = {
      ...existingUser,
      id: existingUser.id,
      name: body.user ?? existingUser.name,
      email: body.email ?? existingUser.email,
    };

    users[userIndex] = updatedUser;

    await writeUsers(users);

    return updatedUser;
  }

  @Delete("/:id")
  async delete(@Param("id") id: number) {
    const users = await readUsers();

    const userIndex = users.findIndex((u) => u.id === Number(id));

    if (userIndex === -1 || !users[userIndex]) {
      throw new Error("User not found");
    }

    users.splice(userIndex, 1);

    await writeUsers(users);

    return { message: "User deleted successfully" };
  }
}


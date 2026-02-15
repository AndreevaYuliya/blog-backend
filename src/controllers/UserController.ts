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

import { AppDataSource } from "../data-source/data-source.ts";
import { User } from "../entity/User.ts";

@JsonController("/users")
export class UserController {
  @Get("/")
  async getAll() {
    const users = await AppDataSource.getRepository(User).find();

    return users;
  }

  @Post("/")
  async create(@Body() body: Partial<User>) {
    const userRepository = AppDataSource.getRepository(User);

    if (!body.name || !body.email) {
      throw new Error("Name and email are required");
    }

    const newUser = userRepository.create({
      name: body.name,
      email: body.email,
    });

    await userRepository.save(newUser);

    return newUser;
  }

  @Patch("/:id")
  async update(@Param("id") id: number, @Body() body: Partial<User>) {
    const userRepository = AppDataSource.getRepository(User);
    const user = await userRepository.findOneBy({ id: Number(id) });

    if (!user) {
      throw new Error("User not found");
    }

    const updatedUser: User = {
      ...user,
      id: user.id,
      name: body.name ?? user.name,
      email: body.email ?? user.email,
    };

    await userRepository.save(updatedUser);

    return updatedUser;
  }

  @Delete("/:id")
  async delete(@Param("id") id: number) {
    const userRepository = AppDataSource.getRepository(User);
    const user = await userRepository.findOneBy({ id: Number(id) });

    if (!user) {
      throw new Error("User not found");
    }

    await userRepository.remove(user);

    return { message: "User deleted successfully" };
  }
}


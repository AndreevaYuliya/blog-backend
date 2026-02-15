import { IsEmail, IsNotEmpty, IsOptional, IsString } from "class-validator";
import type { User } from "../models/user.ts";

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  user!: User["name"];

  @IsEmail()
  email!: User["email"];
}

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  user?: User["name"];

  @IsOptional()
  @IsEmail()
  email?: User["email"];
}


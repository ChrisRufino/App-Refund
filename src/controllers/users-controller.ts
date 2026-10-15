import { prisma } from "@/database/prisma";
import { AppError } from "@/utils/AppError";
import { UserRole } from "@prisma/client";
import { hash } from "bcrypt";
import { Request, Response } from "express";
import { z } from "zod";

class UsersController {
  async create(request: Request, response: Response) {
    const bodySchema = z.object({
      name: z.string().trim().min(2, { message: "Nome é obrigatório" }),
      email: z
        .string()
        .trim()
        .email({ message: "Email inválido" })
        .toLowerCase(),

      password: z
        .string()
        .min(6, { message: "A senha deve ter pelo menos 6 numeros" }),

      role: z
        .enum([UserRole.employee, UserRole.manage])
        .default(UserRole.employee),
    });

    const { name, email, password, role } = bodySchema.parse(request.body);

    const usersWithSameEmail = await prisma.user.findFirst({
      where: { email },
    });

    if (usersWithSameEmail) {
      throw new AppError("This email already exists");
    }

    const hashedPassword = await hash(password, 8);

    await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role,
      },
    });

    response.status(201).json();
  }
}

export { UsersController };

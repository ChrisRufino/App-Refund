import { AppError } from "@/utils/AppError";
import { NextFunction, Request, Response } from "express";

// [ "manage","employ"]

function verifyUserAuthorization(role: string[]) {
  return (request: Request, response: Response, next: NextFunction) => {
    // se o perfil nao estiver na role do banco de dados fará a verificaçao abaixo.

    if (!request.user || !role.includes(request.user.role)) {
      throw new AppError("NAO AUTORIZADO", 401);
    }

    return next();
  };
}
export { verifyUserAuthorization };

import { Router } from "express";
import { refundsRoutes } from "./refunds-routes";
import { sessionsRoutes } from "./sessions-routes";
import { usersRoutes } from "./users-routes";

const routes = Router();

//Rotas publicas
routes.use("/users", usersRoutes);
routes.use("/sessions", sessionsRoutes);

// Rotas Privadas

routes.use("/refunds", refundsRoutes);

export { routes };

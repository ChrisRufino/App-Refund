import cors from "cors";
import express from "express";
import "express-async-errors";
import { errorhandling } from "./middlewares/error-handling";

import { routes } from "./routes";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("hello");
});

app.use(routes);

app.use(errorhandling);
export { app };

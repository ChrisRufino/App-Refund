import cors from "cors";
import express from "express";
import { errorhandling } from "./middlewares/error-handling";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("hello");
});

app.use(errorhandling);
export { app };

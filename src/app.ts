import cors from "cors";
import type { NextFunction, Request, Response } from "express";
import express from "express";
import { isHttpError, NotFound } from "http-errors";

import weatherRoutes from "@/routes/weatherRoutes";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is working!");
});

app.use("/", weatherRoutes);

app.use((req, res, next) => {
  next(NotFound("Route not found"));
});

app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
  let status = 500;
  let message = "Something went wrong";

  if (isHttpError(err)) {
    status = err.statusCode || err.status || status;
    message = err.message;
  } else if (err instanceof Error) {
    message = err.message;
  }

  res.status(status).json({ message });
});

export default app;

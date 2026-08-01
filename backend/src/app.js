import express from "express";
import errorMiddleware from "./middleware/errorMiddleware.js";
import userRouter from "./routes/userRoutes.js";
import cors from "cors";
import { env } from "./config/env.js";
import eventRouter from "./routes/eventRoutes.js";
import healthRouter from "./routes/healthRoutes.js";

const app = express();

app.use(
  cors({
    origin: env.FRONTEND_URL,
  }),
);
app.use(express.json());
app.use("/api/users", userRouter);
app.use("/api/events", eventRouter);
app.use("/api/health",healthRouter)
app.use(errorMiddleware);
export default app;

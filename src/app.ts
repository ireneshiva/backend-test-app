import express from "express";
import articleRoutes from "./routes/article.routes";
import { errorMiddleware } from "./middleware/error.middleware";

const app = express();

app.use(express.json());

app.use("/", articleRoutes);

app.use(errorMiddleware);

export default app;
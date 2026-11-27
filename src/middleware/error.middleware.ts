import {
  Request,
  Response,
  NextFunction,
} from "express";
import { Error as MongooseError } from "mongoose";

import { AppError } from "../errors/AppError";

export const errorMiddleware = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      error: err.message,
    });
  }

  if (err instanceof MongooseError.ValidationError) {
    const firstError = Object.values(err.errors)[0];

    return res.status(400).json({
      success: false,
      error: firstError.message,
    });
  }

  console.error(err);

  return res.status(500).json({
    success: false,
    error: "Internal server error",
  });
};
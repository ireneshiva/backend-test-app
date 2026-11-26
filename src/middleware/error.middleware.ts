import {
  Request,
  Response,
  NextFunction
} from "express";

import { AppError } from "../errors/AppError";
import { ArticleParams } from "../types/article.types";

export const errorMiddleware = (
  err: Error,
  req: Request<ArticleParams>,
  res: Response,
  next: NextFunction
) => {

  if (err instanceof AppError) {
    return res.status(
      err.statusCode
    ).json({
      success: false,
      error: err.message
    });
  }

  console.error(err);

  return res.status(500).json({
    success: false,
    error: "Internal server error"
  });
};
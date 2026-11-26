import {
  Request,
  Response,
  NextFunction
} from "express";
import { ArticleParams } from "../types/article.types";


export const asyncHandler =
  (fn: Function) =>
  (
    req: Request<ArticleParams>,
    res: Response,
    next: NextFunction
  ) =>
    Promise.resolve(
      fn(req, res, next)
    ).catch(next);
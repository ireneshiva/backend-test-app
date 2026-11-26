import { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import { ArticleParams } from "../types/article.types";

export const validateObjectId = (
    req: Request<ArticleParams>,
    res: Response,
    next: NextFunction
) => {
  const id = String(req.params.id);

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
            message: "Invalid article id",
    });
    }

  next();
};
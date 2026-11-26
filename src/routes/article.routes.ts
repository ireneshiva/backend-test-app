import { Router } from "express";

import {
  createArticle,
  getArticles,
  publishArticle,
  deleteArticle
} from "../controllers/article.controller";

import { asyncHandler } from "../utils/asyncHandler";

import { validateObjectId } from "../middleware/validator.middleware";


const router = Router();


router.post(
  "/articles",
  asyncHandler(createArticle)
);

router.get(
  "/articles",
  asyncHandler(getArticles)
);

router.patch(
  "/articles/:id/publish",
  validateObjectId,
  asyncHandler(publishArticle)
);

router.delete(
  "/articles/:id",
  validateObjectId,
  asyncHandler(deleteArticle)
);

export default router;
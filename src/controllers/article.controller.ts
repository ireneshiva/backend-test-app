import { Request, Response } from "express";
import * as articleService from "../services/article.service";
import { sendResponse } from "../utils/apiResponse";
import { ArticleParams } from "../types/article.types";

export const createArticle = async (
  req: Request<ArticleParams>,
  res: Response
) => {

  const article = await articleService.createArticle(
    req.body
  );

  return sendResponse(
    res,
    201,
    article
  );
};

export const getArticles = async (
  req: Request,
  res: Response
) => {
  const hashtags = req.query.hashtags
    ? (req.query.hashtags as string)
        .split(",")
        .map((tag) => tag.trim())
    : undefined;

  const articles = await articleService.getArticles(
    hashtags
  );

  return sendResponse(res, 200, articles);
};

export const publishArticle = async (
  req: Request<ArticleParams>,
  res: Response
) => {

  const article =
    await articleService.publishArticle(
      req.params.id
    );

  return sendResponse(
    res,
    200,
    article
  );
};

export const deleteArticle = async (
  req: Request<ArticleParams>,
  res: Response
) => {

  await articleService.deleteArticle(
    req.params.id
  );

  return sendResponse(
    res,
    204
  );
};
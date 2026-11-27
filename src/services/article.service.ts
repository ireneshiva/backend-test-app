import Article from "../models/Article";
import { AppError } from "../errors/AppError";

export const createArticle = async (articleData: any) => {
  return Article.create({
    ...articleData,
    author: "Brian Fox",
  });
};

export const getArticles = async (
  hashtags?: string[]
) => {
  const filter: Record<string, unknown> = {
    status: "published",
  };

  if (hashtags?.length) {
    filter.hashtags = {
      $all: hashtags,
    };
  }

  return Article.find(filter);
};
export const publishArticle = async (
  id: string
) => {

  const article =
    await Article.findById(id);

  if (!article) {
    throw new AppError(
      "Article not found",
      404
    );
  }

  if (article.status === "published") {
    throw new AppError(
      "Article already published",
      409
    );
  }

  article.status = "published";

  await article.save();

  return article;
};

export const deleteArticle = async (id: string) => {
  const article = await Article.findByIdAndDelete(id);

  if (!article) {
    throw new AppError(
      "Article not found",
      404
    );
  }
};
import { Response } from "express";

export const sendResponse = (
  res: Response,
  statusCode: number,
  data?: unknown
) => {

  if (statusCode === 204) {
    return res.sendStatus(204);
  }

  return res.status(statusCode).json({
    success: true,
    data
  });
};
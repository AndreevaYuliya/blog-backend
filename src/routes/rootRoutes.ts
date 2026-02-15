import { Router, type Request, type Response } from "express";

export const rootRoutes = Router();

rootRoutes.get("/", (_req: Request, res: Response) => {
  const author = { author: "Yuliia" };

  console.log("Main page was called by", author);

  res.json(author);
});

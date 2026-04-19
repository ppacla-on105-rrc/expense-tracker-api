import { Request, Response, NextFunction } from "express";

export const mockAuth = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const userId = req.headers["user-id"];

  if (!userId) {
    res.status(401).json({ message: "Unauthorized: user-id header missing" });
    return;
  }

  next();
};
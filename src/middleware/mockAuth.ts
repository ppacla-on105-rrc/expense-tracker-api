import { Request, Response, NextFunction } from "express";

export const mockAuth = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const userId = req.headers["user-id"] as string;

  if (!userId) {
    res.status(401).json({ message: "Unauthorized: user-id header missing" });
    return;
  }

  req.headers["authenticated-user"] = userId;

  next();
};
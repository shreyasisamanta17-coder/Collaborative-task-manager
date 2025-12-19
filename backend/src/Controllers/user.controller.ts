import { Request, Response } from "express";
import { findUserById } from "../repositories/user.repositories";

export const getMe = async (req: Request, res: Response) => {
  if (!req.user || !req.user.id) {
    return res.status(401).json({ error: "User not authenticated" });
  }

  const user = await findUserById(req.user.id);
  res.json(user);
};

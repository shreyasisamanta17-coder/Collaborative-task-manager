import { Request, Response } from "express";
import { createTaskSchema } from "./task.dto";
import { createTaskService } from "./task.service";

export const createTask = async (req: Request, res: Response) => {
  try {
    const data = createTaskSchema.parse(req.body);
    const userId = req.user!.id;

    const task = await createTaskService(data, userId);

    res.status(201).json(task);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

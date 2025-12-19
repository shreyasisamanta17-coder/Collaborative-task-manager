import { Request, Response } from "express";
import { createTaskSchema } from "../dto/task.dto";
import { createTaskService,getMyTasksService,
  getCreatedTasksService,
  getOverdueTasksService, updateTaskService } from "../Services/task.service";

export const getMyTasksController = async (
  req: Request,
  res: Response
) => {
  const tasks = await getMyTasksService(req.user!.id);
  res.json(tasks);
};

export const getCreatedTasksController = async (
  req: Request,
  res: Response
) => {
  const tasks = await getCreatedTasksService(req.user!.id);
  res.json(tasks);
};

export const getOverdueTasksController = async (
  req: Request,
  res: Response
) => {
  const tasks = await getOverdueTasksService(req.user!.id);
  res.json(tasks);
};


export const createTaskController = async (
  req: Request,
  res: Response
) => {
 const parsed = createTaskSchema.safeParse(req.body);


  if (!parsed.success) {
    return res.status(400).json(parsed.error);
  }

  const task = await createTaskService(
    parsed.data,
    req.user!.id
  );

  res.status(201).json(task);
};
export const updateTaskController = async (req: Request, res: Response) => {
  const taskId = req.params.id;

  const updatedTask = await updateTaskService(
    taskId,
    req.user!.id,
    req.body
  );

  res.json(updatedTask);
};


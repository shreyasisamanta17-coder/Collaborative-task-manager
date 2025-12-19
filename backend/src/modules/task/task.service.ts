import { CreateTaskDto } from "./task.dto";
import { createTaskRepo } from "./task.repository";

export const createTaskService = async (
  data: CreateTaskDto,
  userId: string
) => {
  return createTaskRepo(data, userId);
};

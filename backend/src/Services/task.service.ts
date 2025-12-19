import prisma from "../utils/prisma";
import { CreateTaskDto } from "../dto/task.dto";
import { createTask } from "../repositories/task.repository";


import {
  getTasksAssignedToUser,
  getTasksCreatedByUser,
  getOverdueTasks
} from "../repositories/task.repository";

export const createTaskService = (
  dto: CreateTaskDto,
  userId: string
) => {
  return createTask(dto, userId);
};
export const getMyTasksService = (userId: string) => {
  return getTasksAssignedToUser(userId);
};

export const getCreatedTasksService = (userId: string) => {
  return getTasksCreatedByUser(userId);
};

export const getOverdueTasksService = (userId: string) => {
  return getOverdueTasks(userId);
};
export const updateTaskService = async (
  taskId: string,
  userId: string,
  data: Partial<CreateTaskDto>
) => {
  // 1️⃣ first check ownership
  const task = await prisma.task.findFirst({
    where: {
      id: taskId,
      creatorId: userId
    }
  });

  if (!task) {
    throw new Error("Task not found or not authorized");
  }

  // 2️⃣ update using unique id ONLY
  return prisma.task.update({
    where: { id: taskId },
    data
  });
};

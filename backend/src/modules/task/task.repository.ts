import { prisma } from "../../utils/prisma";
import { CreateTaskDto } from "./task.dto";

export const createTaskRepo = (
  data: CreateTaskDto,
  creatorId: string
) => {
  return prisma.task.create({
    data: {
      title: data.title,
      description: data.description,
      dueDate: new Date(data.dueDate),
      priority: data.priority,
      status: data.status ?? "TODO",
      assignedToId: creatorId,
      creatorId
    }
  });
};
export const getTasksAssignedToUser = (userId: string) => {
  return prisma.task.findMany({
    where: {
      assignedToId: userId
    },
    orderBy: {
      dueDate: "asc"
    }
  });
};

export const getTasksCreatedByUser = (userId: string) => {
  return prisma.task.findMany({
    where: {
      creatorId: userId
    },
    orderBy: {
      dueDate: "asc"
    }
  });
};

export const getOverdueTasks = (userId: string) => {
  return prisma.task.findMany({
    where: {
      assignedToId: userId,
      dueDate: {
        lt: new Date()
      },
      status: {
        not: "COMPLETED"
      }
    }
  });
};

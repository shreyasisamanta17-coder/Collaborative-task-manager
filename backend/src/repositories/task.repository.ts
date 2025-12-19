import { prisma } from "../utils/prisma";
import { CreateTaskDto } from "../dto/task.dto";
import { Priority,Status } from "@prisma/client";

export const createTask = (
  data: CreateTaskDto,
  creatorId: string
) => {
  return prisma.task.create({
    data: {
      title: data.title,
      description: data.description,
      dueDate: data.dueDate,
      priority: data.priority as Priority,
      status: data.status as Status,

      creator: {
        connect: { id: creatorId }
      },

      assignee: {
        connect: { id:creatorId }
      }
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

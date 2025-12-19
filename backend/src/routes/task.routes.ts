import { Router } from "express";
import { createTaskController,
  getMyTasksController,
  getCreatedTasksController,
  getOverdueTasksController,updateTaskController} from "../Controllers/task.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();
router.get("/my", authMiddleware, getMyTasksController);
router.get("/created", authMiddleware, getCreatedTasksController);
router.get("/overdue", authMiddleware, getOverdueTasksController);
router.put("/:id", updateTaskController);


router.post("/", authMiddleware, createTaskController);
router.patch("/:id", authMiddleware, updateTaskController);


export default router;

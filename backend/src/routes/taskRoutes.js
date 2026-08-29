import express from "express";

import {
  createTask,
  getProjectTasks,
  updateTask,
  deleteTask,
} from "../controllers/taskController.js";

import {
  protect,
} from "../middleware/authMiddleware.js";


const router = express.Router();


router.use(protect);


router.post(
  "/project/:projectId",
  createTask
);

router.get(
  "/project/:projectId",
  getProjectTasks
);

router.put(
  "/:taskId",
  updateTask
);

router.delete(
  "/:taskId",
  deleteTask
);


export default router;
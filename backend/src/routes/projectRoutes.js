import express from "express";

import {
  createProject,
  getProjects,
  getProjectById,
} from "../controllers/projectController.js";

import {
  protect,
} from "../middleware/authMiddleware.js";


const router = express.Router();


router.use(protect);


router.post(
  "/",
  createProject
);

router.get(
  "/",
  getProjects
);

router.get(
  "/:id",
  getProjectById
);


export default router;
import express from "express";

import {
  createMilestone,
  getMilestones,
  updateMilestone,
} from "../controllers/milestoneController.js";

import {
  protect,
} from "../middleware/authMiddleware.js";


const router = express.Router();

router.use(protect);


router.post(
  "/project/:projectId",
  createMilestone
);

router.get(
  "/project/:projectId",
  getMilestones
);

router.put(
  "/:id",
  updateMilestone
);


export default router;
import { Router } from "express";
import {
  getProjects,
  createProject,
} from "../controllers/project.controller.js";
import { updateProject } from "../controllers/project.controller.js";
import { deleteProject } from "../controllers/project.controller.js";

const router = Router();

router.get("/", getProjects);
router.post("/", createProject);
router.put("/:id", updateProject);
router.delete("/:id", deleteProject);

export default router;

import { Router } from "express";
import * as controller from "../controllers/issueController.js";

const router = Router();
router.param("id", controller.loadIssue);
router.get("/", controller.listIssues);
router.get("/:id", controller.showIssue);
router.patch("/:id/status", controller.changeStatus);
router.post("/:id/notes", controller.addNote);
export default router;

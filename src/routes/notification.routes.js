import { Router } from "express";
import notificationController from "../controllers/notification.controller.js";
import tokenGuard from "../guards/check.token.guard.js";
import { adminOrInstructorGuard } from "../guards/role.guard.js";

const notificationRouter = Router();

notificationRouter.post("/", tokenGuard, adminOrInstructorGuard, notificationController.CREATE);

notificationRouter.get("/", tokenGuard, notificationController.GET_ALL);

notificationRouter.get("/:id", tokenGuard, notificationController.GET_BY_ID);

notificationRouter.delete("/:id", tokenGuard, adminOrInstructorGuard, notificationController.DELETE);

export default notificationRouter;

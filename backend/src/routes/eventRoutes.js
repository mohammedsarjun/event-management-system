import { Router } from "express";
import { eventController, eventLogController } from "../config/container.js";
import validate from "../middleware/validate.js";
import { createEventSchema } from "../shared/validators/eventValidator.js";

const eventRouter = Router();

eventRouter.post("/", validate(createEventSchema), eventController.createEvent);

eventRouter.get("/", eventController.getEvents);

eventRouter.patch("/:eventId", eventController.editEvent);

eventRouter.get("/:eventId/logs", eventLogController.getEventsLogs);

export default eventRouter;

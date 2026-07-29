import {Router} from "express"
import { eventController } from "../config/container.js"
import validate from "../middleware/validate.js"
import { createEventSchema } from "../shared/validators/eventValidator.js"
import event from "../model/Event.js"

const eventRouter=Router()


eventRouter.post("/",validate(createEventSchema),eventController.createEvent)

eventRouter.get("/",eventController.getEvents)

eventRouter.patch("/:eventId",eventController.editEvent)

export default eventRouter
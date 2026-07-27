import {Router} from "express"
import { eventController } from "../config/container.js"

const eventRouter=Router()


eventRouter.post("/",eventController.createEvent)

export default eventRouter
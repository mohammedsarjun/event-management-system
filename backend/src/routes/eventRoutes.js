import {Router} from "express"
import { eventController } from "../config/container.js"
import validate from "../middleware/validate.js"
import { createEventSchema } from "../shared/validators/eventValidator.js"

const eventRouter=Router()


eventRouter.post("/",(req,res,next)=>{
    console.log(req.body)
    next()
},validate(createEventSchema),eventController.createEvent)

export default eventRouter
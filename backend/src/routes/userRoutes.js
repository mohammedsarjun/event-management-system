import { Router } from "express";
import validate from "../middleware/validate.js";
import { userSchema } from "../shared/validators/userValidator.js";
import { userController } from "../config/container.js";

const userRouter = Router();

userRouter.post("/", validate(userSchema), userController.createUser);
userRouter.get("/", userController.getUser);

export default userRouter;

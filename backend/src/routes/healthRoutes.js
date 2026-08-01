import {Router} from "express"
import { HttpStatus } from "../shared/constants/httpStatus.js";

const healthRouter=Router()

healthRouter.get("/", (req, res) => {
  res.status(HttpStatus.OK).json({ status: "ok" });
});

export default healthRouter
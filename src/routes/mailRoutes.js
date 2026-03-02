import express from "express";
import { postMail } from "../controllers/mailControllers.js";
import { validateRequest } from "../middlewares/validateRequest.js";

const mailRouter = express.Router();

mailRouter.use(validateRequest);
mailRouter.route("/").post(validateRequest, postMail);

export default mailRouter;

import express from "express";
import { postMail, testMail } from "../controllers/mailControllers.js";
import { validateRequest } from "../middlewares/validateRequest.js";

const mailRouter = express.Router();

mailRouter.use(validateRequest);
mailRouter.route("/").post(validateRequest, postMail);
mailRouter.route("/test").post(validateRequest, testMail);

export default mailRouter;

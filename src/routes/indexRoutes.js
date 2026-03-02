import express from "express";
import mailRouter from "./mailRoutes.js";
import { mailValidator } from "../validators/mailValidator.js";

const router = express.Router();

router.route("/").get((req, res) => {
  res.status(200).json({ message: "Hello World!" });
});

router.use("/api/mail", mailValidator, mailRouter);

export default router;

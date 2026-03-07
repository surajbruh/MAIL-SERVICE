import express from "express";
import dotenv from "dotenv";

import cors from "cors";
import helmet from "helmet";
import limiter from "./middlewares/limiter.js";

import router from "./routes/indexRoutes.js";

dotenv.config({});

const app = express();

app.use(cors());
app.use(helmet());
app.use(limiter);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/", router);

export { app };

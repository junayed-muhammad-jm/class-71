import express, { Application } from "express";
import router from "./app/router";
import { globalErrorHandler } from "./app/middleware/globalErrorHandler";

import cors from "cors";

const app: Application = express();
app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use("/api/v1", router);
app.use(globalErrorHandler);

export default app;

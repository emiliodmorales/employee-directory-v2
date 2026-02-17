import express from "express";
const app = express();
export default app;

import employeeRouter from "#employeeRouter";

app.use("/", (req, res, next) => {
  console.log(req.method + " " + req.originalUrl);
  next();
});

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello employees!");
});

app.use("/employees", employeeRouter);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Something went wrong");
});

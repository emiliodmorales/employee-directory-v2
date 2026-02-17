import {
  addEmployee,
  getEmployee,
  getEmployees,
  getRandomEmployee,
} from "#db/employees";

import { Router } from "express";

const employeeRouter = Router();

employeeRouter.get("/", (req, res) => {
  const employees = getEmployees();
  res.send(employees);
});

// Note: this middleware has to come first! Otherwise, Express will treat
// "random" as the argument to the `id` parameter of /employees/:id.
employeeRouter.get("/random", (req, res) => {
  const employee = getRandomEmployee();
  res.send(employee);
});

employeeRouter.get("/:id", (req, res) => {
  const { id } = req.params;

  // req.params are always strings, so we need to convert `id` into a number
  // before we can use it to find the employee
  const employee = getEmployee(+id);

  if (!employee) {
    return res.status(404).send("Employee not found");
  }

  res.send(employee);
});

employeeRouter.post("/", (req, res) => {
  if (!req.body) return res.status(400).send("Invalid request body");
  console.log(req.body);

  const { name } = req.body;
  const employee = addEmployee(name);

  return res.status(201).send(employee);
});

export default employeeRouter;

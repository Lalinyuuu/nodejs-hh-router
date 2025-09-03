import express from "express";
import bodyParser from "body-parser";
import accountsRouter from "./router/accounts.js";
import assignmentsRouter from "./router/assignments.js";

const app = express();
const port = 4000;

app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.send("Hello Teacher!!");
});

app.use("/accounts", accountsRouter);
app.use("/assignments", assignmentsRouter);


app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(port, () => {
  console.log(`Server is running at the port ${port}`);
});
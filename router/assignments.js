import { Router } from "express";
import { assignments } from "../data/assignments.js";

const router = Router();

router.get("/", (req, res) => {
  res.json({ data: assignments });
});

router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const found = assignments.find(a => a.id === id);
  if (!found) {
    return res.status(404).json({ message: `Assignment ${id} not found` });
  }
  res.json({ data: found });
});

export default router;
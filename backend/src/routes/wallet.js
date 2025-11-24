import express from "express";
import { query } from "../db.js";

const router = express.Router();

router.get("/summary", async (req, res) => {
  res.json({
    balance: 0,
    lifetime_earnings: 0,
    tasks_completed: 0,
  });
});

router.get("/transactions", async (req, res) => {
  res.json([]);
});

export default router;

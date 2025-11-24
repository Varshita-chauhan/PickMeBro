import express from "express";
import { query } from "../db.js";

const router = express.Router();

router.post("/going-out", async (req, res) => {
  const {
    helper_id,
    start_lat,
    start_lng,
    destination_lat,
    destination_lng,
    mode_of_transport,
  } = req.body;
  return res.json({
    helper_id,
    start_lat,
    start_lng,
    destination_lat,
    destination_lng,
    mode_of_transport,
    active: true,
  });
});

router.get("/nearby-requests", async (req, res) => {
  try {
    const result = await query("select * from requests where status = 'pending'");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch nearby requests" });
  }
});

export default router;

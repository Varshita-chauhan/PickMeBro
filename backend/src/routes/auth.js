import express from "express";
import { supabase } from "../supabaseClient.js";

const router = express.Router();

const DSU_DOMAIN = "@dsu.edu.in";

router.post("/signup", async (req, res) => {
  const { email } = req.body;

  if (!email || typeof email !== "string") {
    return res.status(400).json({ error: "Email is required" });
  }

  const trimmed = email.trim().toLowerCase();
  if (!trimmed.endsWith(DSU_DOMAIN)) {
    return res.status(400).json({ error: "Only college emails ending with dsu.edu.in are allowed" });
  }

  const { data, error } = await supabase
    .from("users")
    .upsert(
      {
        campus_email: trimmed,
        email_verified: false,
      },
      { onConflict: "campus_email" },
    )
    .select("id, campus_email")
    .single();

  if (error) {
    console.error("Supabase signup error:", error);
    return res.status(500).json({ error: "Failed to register user" });
  }

  return res.json({ user: data });
});

router.get("/me", async (req, res) => {
  // Placeholder: later will use auth token; for now just a stub.
  return res.status(501).json({ error: "Not implemented" });
});

router.get("/score", async (req, res) => {
  const { email } = req.query;

  if (!email || typeof email !== "string") {
    return res.status(400).json({ error: "email query param is required" });
  }

  const trimmed = email.trim().toLowerCase();

  const { data, error } = await supabase
    .from("users")
    .select("xp, wallet_balance")
    .eq("campus_email", trimmed)
    .single();

  if (error) {
    console.error("Supabase score fetch error:", error);
    return res.status(500).json({ error: "Failed to fetch score" });
  }

  const xp = data?.xp ?? 0;
  const wallet = data?.wallet_balance ?? 0;

  return res.json({ xp, wallet });
});

export default router;

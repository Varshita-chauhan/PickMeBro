import express from "express";
import { supabase } from "../supabaseClient.js";

const router = express.Router();

async function geocodeAddress(address) {
  if (!address) return { lat: null, lng: null };

  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  if (!apiKey) return { lat: null, lng: null };

  try {
    const url = new URL("https://maps.googleapis.com/maps/api/geocode/json");
    url.searchParams.set("address", address);
    url.searchParams.set("key", apiKey);

    const res = await fetch(url);
    if (!res.ok) return { lat: null, lng: null };
    const body = await res.json();
    const location = body?.results?.[0]?.geometry?.location;
    if (!location) return { lat: null, lng: null };
    return { lat: location.lat, lng: location.lng };
  } catch (err) {
    console.error("Geocoding error:", err);
    return { lat: null, lng: null };
  }
}

async function incrementUserXp(helperEmail, delta) {
  if (!helperEmail) return;

  const { data: user, error: fetchError } = await supabase
    .from("users")
    .select("id, xp")
    .eq("campus_email", helperEmail.toLowerCase())
    .single();

  if (fetchError || !user) {
    console.error("Supabase xp fetch error:", fetchError);
    return;
  }

  const currentXp = typeof user.xp === "number" ? user.xp : Number(user.xp || 0) || 0;

  const { error: updateError } = await supabase
    .from("users")
    .update({ xp: currentXp + delta })
    .eq("id", user.id);

  if (updateError) {
    console.error("Supabase xp update error:", updateError);
  }
}

async function incrementUserWallet(helperEmail, deltaAmount) {
  if (!helperEmail || !deltaAmount) return;

  const { data: user, error: fetchError } = await supabase
    .from("users")
    .select("id, wallet_balance")
    .eq("campus_email", helperEmail.toLowerCase())
    .single();

  if (fetchError || !user) {
    console.error("Supabase wallet fetch error:", fetchError);
    return;
  }

  const currentBalance =
    typeof user.wallet_balance === "number"
      ? user.wallet_balance
      : Number(user.wallet_balance || 0) || 0;

  const { error: updateError } = await supabase
    .from("users")
    .update({ wallet_balance: currentBalance + deltaAmount })
    .eq("id", user.id);

  if (updateError) {
    console.error("Supabase wallet update error:", updateError);
  }
}

router.post("/", async (req, res) => {
  const {
    requester_id,
    category,
    description,
    urgency,
    pickup_location,
    drop_location,
    suggested_tip,
  } = req.body;

  try {
    const [pickupGeo, dropGeo] = await Promise.all([
      geocodeAddress(pickup_location),
      geocodeAddress(drop_location),
    ]);

    const { data, error } = await supabase
      .from("requests")
      .insert([
        {
          requester_id,
          category,
          description,
          urgency,
          pickup_location,
          pickup_lat: pickupGeo.lat,
          pickup_lng: pickupGeo.lng,
          drop_location,
          drop_lat: dropGeo.lat,
          drop_lng: dropGeo.lng,
          suggested_tip,
          status: "pending",
        },
      ])
      .select("*")
      .single();

    if (error) {
      console.error("Supabase insert error:", error);
      return res.status(500).json({ error: "Failed to create request" });
    }

    return res.status(201).json(data);
  } catch (err) {
    console.error("Error inserting request:", err);
    return res.status(500).json({ error: "Failed to create request" });
  }
});

router.get("/", async (req, res) => {
  const { data, error } = await supabase
    .from("requests")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Supabase fetch error:", error);
    return res.status(500).json({ error: "Failed to fetch requests" });
  }

  return res.json(data ?? []);
});

router.get("/:id", async (req, res) => {
  const { data, error } = await supabase
    .from("requests")
    .select("*")
    .eq("id", req.params.id)
    .single();

  if (error) {
    if (error.code === "PGRST116" || error.details?.includes("Results contain 0 rows")) {
      return res.status(404).json({ error: "Not found" });
    }
    console.error("Supabase fetch-by-id error:", error);
    return res.status(500).json({ error: "Failed to fetch request" });
  }

  return res.json(data);
});

function toRad(x) {
  return (x * Math.PI) / 180;
}

function haversineKm(a, b) {
  if (a.lat == null || a.lng == null || b.lat == null || b.lng == null) return Infinity;
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);

  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;

  return 2 * R * Math.asin(Math.sqrt(h));
}

router.post("/on-route-text", async (req, res) => {
  const { source, destination } = req.body;

  if (!source || !destination) {
    return res.status(400).json({ error: "source and destination are required" });
  }

  try {
    const [srcGeo, dstGeo] = await Promise.all([
      geocodeAddress(source),
      geocodeAddress(destination),
    ]);

    if (srcGeo.lat == null || srcGeo.lng == null || dstGeo.lat == null || dstGeo.lng == null) {
      return res.status(400).json({ error: "Could not geocode source/destination" });
    }

    const src = { lat: srcGeo.lat, lng: srcGeo.lng };
    const dst = { lat: dstGeo.lat, lng: dstGeo.lng };
    const directDist = haversineKm(src, dst);

    const { data, error } = await supabase
      .from("requests")
      .select("*")
      .not("pickup_lat", "is", null)
      .not("pickup_lng", "is", null);

    if (error) {
      console.error("Supabase on-route fetch error:", error);
      return res.status(500).json({ error: "Failed to fetch requests" });
    }

    const filtered = (data ?? []).filter((r) => {
      const pickup = { lat: r.pickup_lat, lng: r.pickup_lng };
      const d1 = haversineKm(src, pickup);
      const d2 = haversineKm(pickup, dst);
      return d1 + d2 <= directDist * 1.3 || d1 <= 1 || d2 <= 1;
    });

    return res.json(filtered);
  } catch (err) {
    console.error("on-route-text error:", err);
    return res.status(500).json({ error: "Failed to compute route filter" });
  }
});

router.post("/on-route", async (req, res) => {
  const { source_lat, source_lng, dest_lat, dest_lng } = req.body;

  const src = { lat: Number(source_lat), lng: Number(source_lng) };
  const dst = { lat: Number(dest_lat), lng: Number(dest_lng) };

  if (
    Number.isNaN(src.lat) ||
    Number.isNaN(src.lng) ||
    Number.isNaN(dst.lat) ||
    Number.isNaN(dst.lng)
  ) {
    return res.status(400).json({ error: "Invalid source/destination coordinates" });
  }

  try {
    const directDist = haversineKm(src, dst);

    const { data, error } = await supabase
      .from("requests")
      .select("*")
      .not("pickup_lat", "is", null)
      .not("pickup_lng", "is", null);

    if (error) {
      console.error("Supabase on-route fetch error:", error);
      return res.status(500).json({ error: "Failed to fetch requests" });
    }

    const filtered = (data ?? []).filter((r) => {
      const pickup = { lat: r.pickup_lat, lng: r.pickup_lng };
      const d1 = haversineKm(src, pickup);
      const d2 = haversineKm(pickup, dst);
      return d1 + d2 <= directDist * 1.3 || d1 <= 1 || d2 <= 1;
    });

    return res.json(filtered);
  } catch (err) {
    console.error("on-route error:", err);
    return res.status(500).json({ error: "Failed to compute route filter" });
  }
});

router.post("/:id/accept", async (req, res) => {
  const { helper_email } = req.body;
  const id = req.params.id;

  if (!helper_email) {
    return res.status(400).json({ error: "helper_email is required" });
  }

  const { data, error } = await supabase
    .from("requests")
    .update({ status: "accepted" })
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    console.error("Supabase accept error:", error);
    return res.status(500).json({ error: "Failed to accept request" });
  }

  await incrementUserXp(helper_email, 10);

  return res.json(data);
});

router.post("/:id/complete", async (req, res) => {
  const { helper_email } = req.body;
  const id = req.params.id;

  if (!helper_email) {
    return res.status(400).json({ error: "helper_email is required" });
  }

  const { data, error } = await supabase
    .from("requests")
    .update({ status: "completed" })
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    console.error("Supabase complete error:", error);
    return res.status(500).json({ error: "Failed to complete request" });
  }

  await incrementUserXp(helper_email, 10);

  const tipAmount =
    typeof data.suggested_tip === "number"
      ? data.suggested_tip
      : Number(data.suggested_tip || 0) || 0;
  if (tipAmount > 0) {
    await incrementUserWallet(helper_email, tipAmount);
  }

  return res.json(data);
});

export default router;

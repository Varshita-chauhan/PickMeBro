import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRouter from "./routes/auth.js";
import requestsRouter from "./routes/requests.js";
import helpersRouter from "./routes/helpers.js";
import walletRouter from "./routes/wallet.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", authRouter);
app.use("/api/requests", requestsRouter);
app.use("/api/helpers", helpersRouter);
app.use("/api/wallet", walletRouter);

app.listen(port, () => {
  console.log(`PickMeBro backend running on port ${port}`);
});

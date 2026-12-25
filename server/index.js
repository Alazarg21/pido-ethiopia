import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import paymentsRouter from "./routes/payments.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(helmet());

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error("Origin not allowed by CORS"));
  },
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(express.json({ limit: "1mb" }));

app.get("/", (req, res) => {
  res.json({
    service: "PIDO Ethiopia API",
    status: "running",
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "PIDO Ethiopia API",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/payments", paymentsRouter);

app.use((req, res) => {
  res.status(404).json({
    error: "Endpoint not found.",
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`PIDO Ethiopia API listening on port ${PORT}`);
});
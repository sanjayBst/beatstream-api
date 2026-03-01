const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/auth.route");
const musicRoutes = require("./routes/music.routes");

const app = express();
app.use(express.json());
app.use(cookieParser());

// Allow React frontend to talk to backend with cookies
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3001",
    credentials: true,
  }),
);

app.use("/api/auth", authRoutes);
app.use("/api/music", musicRoutes);

module.exports = app;

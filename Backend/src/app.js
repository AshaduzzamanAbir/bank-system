const express = require("express");
const cookeiParser = require("cookie-parser");

const authRoutes = require("./routes/auth.routes");

const app = express();

app.use(express.json());
app.use(cookeiParser());

app.use("/api/auth", authRoutes);

module.exports = app;

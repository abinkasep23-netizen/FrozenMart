const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("FrozenMart API is running");
});

module.exports = app;

const db = require("./config/db");

const authRoutes = require("./routes/authRoutes");

app.use("/auth", authRoutes);


const userRoutes = require("./routes/userRoutes");

app.use("/user", userRoutes);


app.get("/test", (req, res) => {
  res.send("route OK");
});
// app js ke 2 kaam ser ver ko start karna hai aur database se connect karna hai
dotenv = require("dotenv");
dotenv.config();

const cors = require("cors")
const express = require("express");
const cookies = require("cookie-parser");
const connectToDB = require("./config/database");
const authRoutes = require("./routes/auth.routes");
const songRoutes = require("./routes/song.routes");

connectToDB();

const app = express();
app.use(express.json());
app.use(cors({
    origin : "http://localhost:5173" ,
    credentials :true
}))
app.use(cookies()); // Move this line above the routes
app.use("/api/auth", authRoutes);
app.use("/api/songs", songRoutes);

module.exports = app;
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const cors = require("cors");
const morgan = require("morgan");

// Import Routes
const authRoutes = require("./routes/authRoutes");
const homeImageRoutes = require("./routes/homeImageRoutes");
const testimonialRoutes=require("./routes/testimonialRoutes")
const awrdsRoutes=require("./routes/awardRoutes")
const countRoutes=require("./routes/countAreaRoutes")
const starPlayerRoutes=require("./routes/starPlayerRoutes")
const facilityRoutes=require("./routes/facilityRoutes")
const coachRoutes=require("./routes/coachRoutes")

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Authentication Routes
app.use("/api/auth", authRoutes);


// Protected API Routes
app.use("/api/home-images", homeImageRoutes);
app.use("/api/testimonials",testimonialRoutes)
app.use("/api/awards", awrdsRoutes)
app.use("/api/countArea",countRoutes)
app.use("/api/starPlayers",starPlayerRoutes)
app.use("/api/facility",facilityRoutes)
app.use("/api/coaches",coachRoutes)

app.use((req, res) => res.status(404).json({ message: "Not Found" }));

module.exports = app;

require("dotenv").config();
const express = require("express");
const cors = require("cors");

const authRoutes = require("./auth.routes");
const matchRoutes = require("./match.routes");
const favoriteRoutes = require("./favorite.routes");


const app = express();
const path = require("path");

const cricketRoutes = require("./routes/cricket.routes");
app.use("sports/cricket", cricketRoutes);



// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/auth", authRoutes);
app.use("/matches", matchRoutes);

// Health check
app.get("/", (req, res) => {
  res.send("Mini Sports Backend Running");
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

app.use("/favorites", favoriteRoutes);

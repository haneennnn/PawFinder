const cors = require("cors");
require("dotenv").config();

const express = require("express");
const path = require("path");

const connectDB = require("./config/db-connect");
const petReportRoutes = require("./routes/petReportRoutes");
const claimRoutes = require("./routes/claimRoutes");
const rescueCaseRoutes = require("./routes/rescueCaseRoutes");
const foundPetReportRoutes = require("./routes/foundPetReportRoutes");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const app = express();


app.use(cors({
  origin: ["http://localhost:4200", "https://paw-finder-ucpp.vercel.app"]
}));
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/api/v1/rescueCases", rescueCaseRoutes);
app.use("/api/v1/claims", claimRoutes);
app.use("/api/v1/petReports", petReportRoutes);
app.use("/api/v1/foundPetReports", foundPetReportRoutes);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/dashboard", dashboardRoutes);


app.get("/", (req, res) => {
  res.json({ message: "PawFinder API is running" });
});


app.use((req, res) => {
  res.status(404).json({
    message: "Route not found"
  });
});

// app.use((err, req, res, next) => {
//   console.error(err);

//   res.status(500).json({
//     message: "Internal server error"
//   });
// });


app.use((err, req, res, next) => {
  console.error("FULL ERROR:", err);

  res.status(500).json({
   message: err.message || String(err) || "Internal server error"
  });
});


const PORT = process.env.PORT || 3000;



const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

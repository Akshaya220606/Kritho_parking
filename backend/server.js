const express = require("express");
const cors = require("cors");
const parkingRoutes = require("./routes/parkingRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "ParkSmart AI backend" });
});

app.use("/", parkingRoutes);

app.listen(PORT, () => {
  console.log(`ParkSmart backend running on port ${PORT}`);
});

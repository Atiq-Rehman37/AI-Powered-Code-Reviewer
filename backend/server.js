const express = require("express");
require("dotenv").config();

const cors = require("cors");

const aiRoutes = require("./routes/aiRoutes");

const app = express();
app.use(cors());

app.use(express.json());

app.use("/api", aiRoutes);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

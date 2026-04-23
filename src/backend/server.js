const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const Complaint = require("./models/Complaint");
const complaintRoutes = require("./routes/complaintRoutes");
app.use(cors());
app.use(express.json());
app.use("/api/complaints", complaintRoutes);

// ✅ MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/complaintsDB")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.log(err));

// ✅ Test route
app.get("/", (req, res) => {
  res.send("Server working 🚀");
});

// ✅ Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
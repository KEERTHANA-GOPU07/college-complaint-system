const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema({
  complaintId: String,   // ✅ VERY IMPORTANT
  name: String,
  email: String,
  dept: String,
  category: String,
  complaint: String,
  status: {
    type: String,
    default: "Pending",
  },
}, { timestamps: true });

module.exports = mongoose.model("Complaint", complaintSchema);
// models/Screening.js
const mongoose = require("mongoose");

const ScreeningSchema = new mongoose.Schema({
  symbol: String,
  company: String,
  balanceSheetData: Object,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Screening", ScreeningSchema);

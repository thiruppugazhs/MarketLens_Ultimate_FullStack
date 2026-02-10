import mongoose from "mongoose";

export const AnalysisSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  prompt: String,
  response: Object,
  createdAt: { type: Date, default: Date.now }
});

export const PortfolioSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  stock: String,
  quantity: Number,
  price: Number
});
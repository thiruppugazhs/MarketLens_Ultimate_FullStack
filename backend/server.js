import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import axios from "axios";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB connected"))
.catch(err=>console.log(err));

// User schema
const UserSchema = new mongoose.Schema({
  email: String,
  password: String
});
const User = mongoose.model("User", UserSchema);

// Auth middleware
const auth = (req,res,next)=>{
  const token = req.headers.authorization?.split(" ")[1];
  if(!token) return res.status(401).json({msg:"No token"});
  try{
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  }catch{
    res.status(401).json({msg:"Invalid token"});
  }
};

// Signup
app.post("/api/auth/signup", async (req,res)=>{
  const hashed = await bcrypt.hash(req.body.password,10);
  const user = await User.create({email:req.body.email,password:hashed});
  res.json({success:true});
});

// Login
app.post("/api/auth/login", async (req,res)=>{
  const user = await User.findOne({email:req.body.email});
  if(!user) return res.status(400).json({msg:"User not found"});
  const ok = await bcrypt.compare(req.body.password,user.password);
  if(!ok) return res.status(400).json({msg:"Wrong password"});
  const token = jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"7d"});
  res.json({token});
});

// Gemini AI analysis (backend)
app.post("/api/analyze", auth, async (req,res)=>{
  try{
    const response = await axios.post(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key="+process.env.GEMINI_API_KEY,
      { contents:[{parts:[{text:req.body.prompt}]}] }
    );
    res.json({result: response.data});
  }catch(err){
    res.json({result:"Gemini response placeholder (API key needed)"});
  }
});

app.get("/",(req,res)=>res.send("MarketLens Pro Backend Running"));

app.listen(process.env.PORT,()=>console.log("Server running"));

/* ====== EXTRA FEATURES ====== */
import { AnalysisSchema, PortfolioSchema } from "./models/models.js";
const Analysis = mongoose.model("Analysis", AnalysisSchema);
const Portfolio = mongoose.model("Portfolio", PortfolioSchema);

// Save analysis
app.post("/api/analysis/save", auth, async (req,res)=>{
  const data = await Analysis.create({
    userId:req.user.id,
    prompt:req.body.prompt,
    response:req.body.response
  });
  res.json(data);
});

// Get analysis history
app.get("/api/analysis/history", auth, async (req,res)=>{
  const list = await Analysis.find({userId:req.user.id});
  res.json(list);
});

// Portfolio
app.post("/api/portfolio", auth, async (req,res)=>{
  const item = await Portfolio.create({...req.body,userId:req.user.id});
  res.json(item);
});

app.get("/api/portfolio", auth, async (req,res)=>{
  const items = await Portfolio.find({userId:req.user.id});
  res.json(items);
});

import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/korepetycje");

const User = mongoose.model("User", { email: String, password: String });
const Ad = mongoose.model("Ad", {
  name: String,
  price: Number,
  userId: String,
  lastBid: Number,
});

const SECRET = "sekret";

function auth(req, res, next) {
  const token = req.headers.authorization;
  if (!token) return res.sendStatus(401);
  try {
    const data = jwt.verify(token, SECRET);
    req.user = data;
    next();
  } catch {
    res.sendStatus(403);
  }
}

app.post("/register", async (req, res) => {
  const user = await User.create(req.body);
  res.json(user);
});

app.post("/login", async (req, res) => {
  const user = await User.findOne(req.body);
  if (!user) return res.sendStatus(401);
  const token = jwt.sign({ id: user._id }, SECRET);
  res.json({ token });
});

app.get("/ads", async (req, res) => {
  const ads = await Ad.find().sort({ price: -1 });
  res.json(ads);
});

app.post("/ads", auth, async (req, res) => {
  const ad = await Ad.create({
    ...req.body,
    userId: req.user.id,
    lastBid: 0,
  });
  res.json(ad);
});

app.post("/ads/:id/bid", auth, async (req, res) => {
  const ad = await Ad.findById(req.params.id);
  const now = Date.now();
  if (now - ad.lastBid < 10000) {
    return res.status(400).send("Poczekaj 10s");
  }
  ad.price += 1;
  ad.lastBid = now;
  await ad.save();
  res.sendStatus(200);
});

app.listen(3001, () => console.log("Backend działa na http://localhost:3001"));

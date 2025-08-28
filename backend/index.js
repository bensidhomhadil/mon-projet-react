import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import { sequelize, User } from "./models/User.js";


const app = express();
app.use(bodyParser.json());
app.use(cors({ origin: "*" }));

const PORT = process.env.PORT || 5000;

async function connectWithRetry() {
  let retries = 10;
  while (retries) {
    try {
      await sequelize.authenticate();
      console.log(" Database connected");
      await sequelize.sync({ alter: true });
      console.log(" Database synced");
      break;
    } catch (err) {
      console.log("Database connection failed, retrying in 2s...", err.message);
      retries -= 1;
      await new Promise((res) => setTimeout(res, 2000));
    }
  }
}

connectWithRetry();

// Route de test racine
app.get("/", (req, res) => {
  res.send("🚀 Backend API is running");
});

// Routes API
app.get("/users", async (req, res) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/users", async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: "Name is required" });
    const user = await User.create({ name });
    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));

import "dotenv/config"
import express, { Router } from "express"
import morgan from "morgan"
import mongoose from "mongoose"
import Redis from "ioredis"
import { user } from "./src/user.models.js"

const app = express()
app.use(express.json())
app.use(morgan("dev"))

const connectToDb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("connected to DB")
    } catch (error) {
        console.error("error in db connection");

    }
}
connectToDb()

const redis = new Redis(process.env.Redis)
redis.once("ready", () => {
    console.log("connected to Redis")
})

app.post("/users", async (req, res) => {
    const { name, email } = req.body;
    const newUser = await user.create({ name, email });
    res.status(201).json({ newUser });
});

app.get("/users/:id", async (req, res) => {

    const userFromCache = await redis.get(`user:${req.params.id}`)

    if (userFromCache) return res.json({
        message: " data from cache",
        data: JSON.parse(userFromCache)
    })
    console.log("CACHE MISS");
    const users = await user.findById(req.params.id)
    await redis.set(`user:${req.params.id}`, JSON.stringify(users), "EX", 60)

    res.json({ message: "data from db", user: users })
})


app.listen(3000, () => {
    console.log("server is running on port 3000")
})
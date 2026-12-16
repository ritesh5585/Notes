import "dotenv/config"
import express, { Router } from "express"
import morgan from "morgan"
import mongoose from "mongoose"
import Redis from "ioredis"
import { user } from "./src/user.models.js"
import rateLimit from "express-rate-limit"

const app = express()

const limiter = rateLimit({
    windowMs: 1 * 60 * 1000,
    limit: 100,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    ipv6Subnet: 56,
    message: {
        error: "too many request received"
    },
    statusCode: 429
})

app.use(express.json())
app.use(morgan("dev"))
app.use(limiter)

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

app.get("/", async (req, res) => {
    let sum = 0
    for (let i = 1; i <= 100000000; i++) {
        sum += i
    }
    res.json({ data: sum })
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
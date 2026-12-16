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
    const newUser = new user
    res.json({ newUser })
})

app.get("/users/:id", async (req, res) => {
    const users = await user.findOne({ id: req.params.id })
    res.json({ users })
})

app.listen(3000, () => {
    console.log("server is running on port 3000")
})
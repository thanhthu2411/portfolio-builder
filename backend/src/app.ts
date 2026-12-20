import "dotenv/config"
import express from "express"

const app = express()

app.get("/api/v1/health", (req, res) => {
    res.status(200).json({ok: true})
})


app.get("/", (req, res) => {
    res.send("Hello")
})

export default app
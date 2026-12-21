import "dotenv/config"
import express from "express"
import {notFound, errorHandler} from "./middleware/errorHandler.js";
import {AppError} from "./errors/AppError.js";
import cors from "cors"

const app = express()
app.use(cors({origin: process.env.FRONTEND_URL, credentials: true}))
app.use(express.json())
app.get("/api/health", (req, res) => {
    res.status(200).json({ok: true})
})

app.get("/", (req, res) => {
    res.send("Hello")
})

app.get('/api/test-error', () => {
    throw new AppError('Test error', 400);
});

app.get('/api/test-async-error', async () => {
    throw new AppError('Test async error', 400);
});

app.use(notFound)
app.use(errorHandler)
export default app
import "dotenv/config"
import express from "express"
import {notFound, errorHandler} from "./middleware/errorHandler.js";
import {AppError} from "./errors/AppError.js";
import routes from "./routes/routes.mjs"
import cors from "cors"
import cookieParser from "cookie-parser"

const app = express()
app.use(cors({origin: process.env.FRONTEND_URL, credentials: true}))
app.use(express.json())
app.use(cookieParser())
app.get("/api/health", (req, res) => {
    res.status(200).json({ok: true})
})
app.use("/api", routes)


app.use(notFound)
app.use(errorHandler)
export default app
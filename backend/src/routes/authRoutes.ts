import userServices from "../services/authService.js"
import userModels from "../models/userModel.js"
import {AppError} from "../errors/AppError.js";
import {type RegisterInput, registerSchema, loginSchema, type LoginInput} from "../validation/auth.js";
import {Router, type Request, type Response, type NextFunction} from "express"
import authService from "../services/authService.js";
import {generateToken} from "../utils.js";
import {cookieOptions} from "../constants.js";
import {requireAuth} from "../middleware/auth.js";

const router: Router = Router()

router.post("/auth/register", async (req: Request, res: Response, next: NextFunction) => {
    try {
        const parsed = registerSchema.safeParse(req.body)
        if (!parsed.success) {
            throw new AppError(parsed.error.issues[0]?.message ?? "Invalid Input", 400)
        }
        
        const input: RegisterInput = parsed.data
        const user = await userServices.registerUser(input)
        return res.status(201).json({user})
        
    } catch (err) {
        console.error(err)
        return next(err)
    }
})

router.post("/auth/login", async (req: Request, res: Response, next: NextFunction) => {
    try {
        const parsed = loginSchema.safeParse(req.body)
        if (!parsed.success) {
            throw new AppError(parsed.error.issues[0]?.message ?? "Invalid Input", 400)
        }
        const input: LoginInput = parsed.data
        const safeUser = await authService.loginUser(input)
        
        res.cookie("token", generateToken(safeUser._id), {
            ...cookieOptions, maxAge: 7 * 24 * 60 * 60 * 1000
        })
        
        res.status(200).json({user: safeUser})
        
    } catch(err) {
        console.error(err)
        return next(err)
    }
})

router.get("/auth/me", requireAuth, async (req: Request, res: Response, next: NextFunction) => {
    const userId = res.locals.userId
    
    const me = await userServices.getUserById(userId)
    if (!me) {
        throw new AppError("Not logged in", 401)
    }
    return res.status(200).json({me})
})

router.post("/auth/logout", async (req: Request, res: Response, next: NextFunction) => {
    res.clearCookie("token", cookieOptions)
    res.status(204).end()
})
export default router
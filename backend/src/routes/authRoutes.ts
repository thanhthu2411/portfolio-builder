import userServices from "../services/authService.js"
import {AppError} from "../errors/AppError.js";
import {type RegisterInput, registerSchema, loginSchema, type LoginInput} from "../validation/auth.js";
import {Router, type Request, type Response, type NextFunction} from "express"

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

router.post("/auth/login", (req: Request, res: Response, next: NextFunction) => {
    try {
        const parsed = loginSchema.safeParse(req.body)
        if (!parsed.success) {
            throw new AppError(parsed.error.issues[0]?.message ?? "Invalid Input", 400)
        }
        const input: LoginInput = parsed.data
        
    } catch(err) {
        console.error(err)
        return next(err)
    }
})

export default router
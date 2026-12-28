import projectServices from "../services/projectServices.js";
import {Router, type Request, type Response, type NextFunction} from "express"
import {requireAuth} from "../middleware/auth.js";

const router: Router = Router()

router.post("/projects", requireAuth, async (req: Request, res: Response, next: NextFunction) => {
    
})
router.get("/projects", requireAuth, async (req: Request, res: Response, next: NextFunction) => {
    
})

export default router
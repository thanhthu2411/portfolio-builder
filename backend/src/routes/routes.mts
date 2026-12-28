import authRoutes from "./authRoutes.js";
import projectRoutes from "./projectRoutes.js"
import {Router} from "express";

const router: Router = Router()

router.use(authRoutes)
router.use(projectRoutes)

export default router

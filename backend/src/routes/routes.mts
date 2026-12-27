import authRoutes from "./authRoutes.js";
import {Router} from "express";

const router: Router = Router()

router.use(authRoutes)

export default router

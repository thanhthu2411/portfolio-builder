import projectServices from "../services/projectServices.js";
import {Router, type Request, type Response, type NextFunction} from "express"
import {requireAuth} from "../middleware/auth.js";
import {AppError} from "../errors/AppError.js";
import {newProjectSchema} from "../validation/project.js";
import {requireParam} from "../utils.js";

const router: Router = Router()

router.post("/projects", requireAuth, async (req: Request, res: Response, next: NextFunction) => {
    const userId = res.locals.userId
    if (!userId) {
        throw new AppError("Not logged in", 401)
    }
    try {
        const  parsed = newProjectSchema.safeParse(req.body)
        if (!parsed.success) {
            throw new AppError(parsed.error.issues[0]?.message ?? "Invalid Input", 400)
        }
        const input = parsed.data
        const project = await projectServices.createNewProject(input, userId)
        res.status(201).json({project})
    } catch(err) {
        console.error(err)
        return next(err)
    }
})
router.get("/projects", requireAuth, async (req: Request, res: Response, next: NextFunction) => {
    const userId = res.locals.userId
    try {
        const projects = await projectServices.getAllProjects(userId)
        res.status(200).json({projects})
    } catch (err) {
        console.error(err)
        return next(err)
    }
})

router.get("/projects/:id", requireAuth, async (req, res) => {
    const userId = res.locals.userId as string
    const project = await projectServices.getProjectById(requireParam(req.params.id, "project id"), userId)
    res.status(200).json({project})
})

router.put("/projects/:id", requireAuth, async (req, res) => {
    const userId = res.locals.userId as string;
    const  parsed = newProjectSchema.safeParse(req.body)
    if (!parsed.success) {
        throw new AppError(parsed.error.issues[0]?.message ?? "Invalid Input", 400)
    }
    const input = parsed.data

    const project = await projectServices.editProject(requireParam(req.params.id, "project id"), userId, input);
    res.status(200).json({ project });
});
router.delete("/api/projects/:id", requireAuth, async (req: Request, res: Response, next: NextFunction) => {
    const userId = res.locals.userId as string;
    await projectServices.deleteProject(requireParam(req.params.id, "project id"), userId)
    res.status(204).end()
})
export default router
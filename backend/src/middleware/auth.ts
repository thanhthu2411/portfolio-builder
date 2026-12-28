import type {Request, Response, NextFunction} from "express";
import {AppError} from "../errors/AppError.js"
import {verifyToken} from "../utils.js";

export function requireAuth(req: Request, res: Response, next: NextFunction) {
    const token = req.cookies?.token;
    const userId = typeof token === 'string' ? verifyToken(token) : null;

    if (!userId) {
        return next(new AppError('Not logged in', 401));
    }

    res.locals.userId = userId
    next();
}
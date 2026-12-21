import type {Response, Request, NextFunction} from "express";
import {AppError} from "../errors/AppError.js";

export function notFound(req: Request, res: Response, next: NextFunction) {
    next(new AppError("Route not found", 404))
}

export function errorHandler(err: unknown, req: Request, res: Response, next: NextFunction) {
    if (res.headersSent) return next(err);

    if (err instanceof AppError) {
        return res.status(err.statusCode).json({ error: { message: err.message } });
    }

    console.error(err);
    res.status(500).json({ error: { message: 'Something went wrong' } });
}
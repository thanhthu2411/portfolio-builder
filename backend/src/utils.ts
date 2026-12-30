import jwt from "jsonwebtoken"
import {AppError} from "./errors/AppError.js";


const JWT_SECRET = process.env.JWT_SECRET
const secret = JWT_SECRET ?? "alongrandomsecretforjwt"

export function generateToken(userId: string) {
    
    const token = jwt.sign({ sub: userId }, secret, { expiresIn: '7d' })
    return token
}

export function verifyToken(token: string) {
    try {
        const payload = jwt.verify(token, secret)
        if (typeof payload === "string" || typeof payload.sub !== "string") {
            return null
        }
        return payload.sub //the userId
    } catch(err) {
        console.log('verify failed:', err instanceof Error ? err.message : err);
        return null
    }
}

export function requireParam(value: string | string[] | undefined, name: string): string {
    if (typeof value !== "string" || value.length ===0) {
        throw new AppError(`Invalid ${name}`, 400)
    }
    return value
}
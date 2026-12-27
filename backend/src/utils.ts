import jwt from "jsonwebtoken"


const JWT_SECRET = process.env.JWT_SECRET
const secret = JWT_SECRET ?? "alongrandomsecretforjwt"

export async function generateToken(userId: string) {
    
    const token = await jwt.sign({ sub: userId }, secret, { expiresIn: '7d' })
    return token
}

export async function verifyToken(token: string) {
    try {
        const payload = jwt.verify(token, secret)
        if (typeof payload === "string" || typeof payload.sub !== "string") {
            return null
        }
        
        return payload.sub //the userId
    } catch(err) {
        return null
    }
}
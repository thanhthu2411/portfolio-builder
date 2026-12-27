import userModel from "../models/userModel.js";
import type {LoginInput, RegisterInput} from "../validation/auth.js";
import type {SafeUser} from "../types.js";
import {AppError} from "../errors/AppError.js";
import bcrypt from "bcryptjs"
import {MongoServerError, type WithId} from "mongodb";
import {type UserDoc} from "../types.js"
const SALT_ROUNDS = 10;

export function toSafeUser(user: WithId<UserDoc>): SafeUser {
    const { passwordHash, _id, ...rest } = user
    return { _id: _id.toString(), ...rest }
}

async function registerUser(input: RegisterInput): Promise<SafeUser> {
    const emailExist = await userModel.findUserByEmail(input.email)
    if (emailExist) {
        throw new AppError("Email already in use", 409)
    }

    const usernameExist = await userModel.findUserByUsername(input.username)
    if (usernameExist) {
        throw new AppError("Username already in use", 409)
    }

    const hashed = await bcrypt.hash(input.password, SALT_ROUNDS)
    const userData = {
        username: input.username,
        email: input.email,
        passwordHash: hashed,
        isPublic: false,
        createdAt: new Date()
    }

    try {
        const newId = await userModel.insertNewUser(userData)
        return {
            _id: newId.toString(),
            username: userData.username,
            email: userData.email,
            isPublic: userData.isPublic,
            createdAt: userData.createdAt
        }
    } catch (err) {
        if (err instanceof MongoServerError && err.code === 11000) {
            const field = Object.keys(err.keyPattern ?? {})[0]
            throw new AppError(`${field === 'username' ? 'Username' : 'Email'} is already taken`, 409)
        }
        throw err
    }

}

async function loginUser(input: LoginInput) {
    const user = await userModel.findUserByEmail(input.email)
    
    if (!user) {
        throw new AppError("Credentials are invalid", 401)
    }
    
    const isMatched = await bcrypt.compare(input.password, user.passwordHash)
    if (!isMatched) {
        throw new AppError("Credentials are invalid", 401)
    }
    
    return toSafeUser(user)
}

async function getUserById(id: string) {
    const user = await userModel.findUserById(id)
    if (!user) {
        throw new AppError("Not logged in", 401)
    }
    return toSafeUser(user)
}

export default {
    registerUser,
    loginUser,
    getUserById
}
import userModel from "../models/userModel.js";
import type {RegisterInput} from "../validation/auth.js";
import type {SafeUser} from "../types.js";
import {AppError} from "../errors/AppError.js";
import bcrypt from "bcryptjs"

const SALT_ROUNDS = 10;

async function registerUser (input: RegisterInput): Promise<SafeUser> {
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
    const newId = await userModel.insertNewUser(userData)
    
    return {
        _id: newId,
        username: userData.username,
        email: userData.email,
        isPublic: userData.isPublic,
        createdAt: userData.createdAt
    }
}

export default {
    registerUser
}
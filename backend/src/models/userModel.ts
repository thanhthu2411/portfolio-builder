import mongoDb from "../db/connect.js"
import type {User} from "../types.js"
import {ObjectId} from "mongodb";

type UserDoc = Omit<User, '_id'>

async function findUserByEmail(email: string) {
    const userCol = mongoDb.getDb().collection<UserDoc>("users")
    return await userCol.findOne({email: email})
}
async function findUserByUsername(username: string) {
    const userCol = mongoDb.getDb().collection<UserDoc>("users")
    return await userCol.findOne({username: username})
}
async function findUserById(id: string) {
    if (!ObjectId.isValid(id)) return null
    const userCol = mongoDb.getDb().collection<UserDoc>("users")
    return await userCol.findOne({_id: new ObjectId(id)})
}
async function insertNewUser(doc: UserDoc) {
    const userCol = mongoDb.getDb().collection<UserDoc>("users")
    const result  = await userCol.insertOne(doc)
    return result.insertedId
}

export default {
    findUserByEmail, findUserByUsername, insertNewUser,
    findUserById
}
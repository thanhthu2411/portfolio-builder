import mongoDb from "../db/connect.js"
import type {User} from "../types.js"

type UserDoc = Omit<User, '_id'>

async function findUserByEmail(email: string) {
    const userCol = mongoDb.getDb().collection<UserDoc>("users")
    return await userCol.findOne({email: email})
}
async function findUserByUsername(username: string) {
    const userCol = mongoDb.getDb().collection<UserDoc>("users")
    return await userCol.findOne({username: username})
}
async function insertNewUser(doc: UserDoc) {
    const userCol = mongoDb.getDb().collection<UserDoc>("users")
    const result  = await userCol.insertOne(doc)
    return result.insertedId.toString()
}

export default {
    findUserByEmail, findUserByUsername, insertNewUser
}
import mongoDb from "../db/connect.js"
import type {ProjectDoc} from "../types.js"
import {ObjectId} from "mongodb";



async function findAllProjects (ownerId: string) {
    const proCol = mongoDb.getDb().collection("projects")
    const result = proCol.find({ownerId: ownerId}).sort({createdAt: -1})
    return result.toArray()
}
async function findProjectById (projectId: string) {
    
}
async function insertNewProject (doc: ProjectDoc) {
    const proCol = mongoDb.getDb().collection("projects")
    const result = await proCol.insertOne(doc)
    return result.insertedId.toString()
}



export default {
    findAllProjects,
    findProjectById,
    insertNewProject
}


import mongoDb from "../db/connect.js"
import type {ProjectDoc} from "../types.js"
import {ObjectId} from "mongodb";

const proCol = mongoDb.getDb().collection("projects")

async function findAllProjects (ownerId: string) {
    const result = proCol.find({ownerId: ownerId}).sort({createdAt: -1})
    return result.toArray()
}
async function findProjectById (projectId: string) {
    
}
async function insertNewProject (doc: ProjectDoc) {
    const result = await proCol.insertOne(doc)
    return result.insertedId.toString()
}



export default {
    findAllProjects,
    findProjectById,
    insertNewProject
}


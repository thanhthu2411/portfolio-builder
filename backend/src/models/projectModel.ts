import mongoDb from "../db/connect.js"
import type {ProjectDoc} from "../types.js"
import {ObjectId} from "mongodb";
import type {NewProjectInput} from "../validation/project.js";


async function findAllProjects(ownerId: string) {
    const proCol = mongoDb.getDb().collection("projects")
    const result = proCol.find({ownerId: ownerId}).sort({createdAt: -1})
    return result.toArray()
}

async function findProjectById(projectId: string) {

}

async function insertNewProject(doc: ProjectDoc) {
    const proCol = mongoDb.getDb().collection("projects")
    const result = await proCol.insertOne(doc)
    return result.insertedId.toString()
}

async function updateProject(proId: string, ownerId: string, input: NewProjectInput) {
    if (!ObjectId.isValid(proId)) return null
    const proCol = mongoDb.getDb().collection("projects")

    const unset: Record<string, ''> = {};
    if (input.description === undefined) unset.description = '';
    if (input.imageUrl === undefined) unset.imageUrl = '';
    return await proCol.findOneAndUpdate({
        id: new ObjectId(proId),
        ownerId
    }, {
        $set: input, 
        ...(Object.keys(unset).length ? {$unset: unset} : {}) // if unset isn't empty, unset those fields
    }, {returnDocument: "after"})
}

async function deleteProject(proId: string, ownerId: string) {
    if (!ObjectId.isValid(proId)) return null
    const proCol = mongoDb.getDb().collection("projects")
    return await proCol.deleteOne({_id: new ObjectId(proId), ownerId})
}


export default {
    findAllProjects,
    findProjectById,
    insertNewProject,
    updateProject,
    deleteProject
}


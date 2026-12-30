import mongoDb from "../db/connect.js"
import type {ProjectDoc} from "../types.js"
import {ObjectId} from "mongodb";
import type {NewProjectInput} from "../validation/project.js";


async function findAllProjects(ownerId: string) {
    const proCol = mongoDb.getDb().collection<ProjectDoc>("projects")
    const result = proCol.find({ownerId: ownerId}).sort({createdAt: -1})
    return result.toArray()
}

async function findProjectById(projectId: string, ownerId: string) {
    if (!ObjectId.isValid(projectId)) return null;
    const proCol = mongoDb.getDb().collection<ProjectDoc>("projects")
    return proCol.findOne({_id: new ObjectId(projectId), ownerId})
}

async function insertNewProject(doc: ProjectDoc) {
    const proCol = mongoDb.getDb().collection<ProjectDoc>("projects")
    const result = await proCol.insertOne(doc)
    return result.insertedId.toString()
}

async function updateProject(proId: string, ownerId: string, input: NewProjectInput) {
    if (!ObjectId.isValid(proId)) return null;
    const proCol = mongoDb.getDb().collection<ProjectDoc>("projects")

    const unset: Record<string, ''> = {};
    if (input.description === undefined) unset.description = '';
    if (input.imageUrl === undefined) unset.imageUrl = '';
    return await proCol.findOneAndUpdate({
        _id: new ObjectId(proId),
        ownerId
    }, {
        $set: input, 
        ...(Object.keys(unset).length ? {$unset: unset} : {}) // if unset isn't empty, unset those fields
    }, {returnDocument: "after"})
}

async function deleteProject(proId: string, ownerId: string) {
    if (!ObjectId.isValid(proId)) return null;
    const proCol = mongoDb.getDb().collection<ProjectDoc>("projects")
    const result = await proCol.deleteOne({_id: new ObjectId(proId), ownerId})
    return result.deletedCount
}


export default {
    findAllProjects,
    findProjectById,
    insertNewProject,
    updateProject,
    deleteProject
}


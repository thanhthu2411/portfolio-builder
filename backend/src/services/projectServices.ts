import {AppError} from "../errors/AppError.js";
import projectModel from "../models/projectModel.js";
import type {NewProjectInput} from "../validation/project.js";
import type {ProjectDoc} from "../types.js";

async function getAllProjects() {
    
}

async function createNewProject(input: NewProjectInput, ownerId: string) {
    const doc: ProjectDoc = {
        ...input,
        ownerId,
        createdAt: new Date()
    }
    try {
        const proId = await projectModel.insertNewProject(doc)
        return {
            _id: proId,
            ...doc
        }
    } catch(err) {
        throw err
    }
}

export default {
    getAllProjects,
    createNewProject
}
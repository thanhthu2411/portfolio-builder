import {AppError} from "../errors/AppError.js";
import projectModel from "../models/projectModel.js";
import type {NewProjectInput} from "../validation/project.js";
import type {ProjectDoc} from "../types.js";

async function getAllProjects(ownerId: string) {
    try {
        const projects = await projectModel.findAllProjects(ownerId)
        return projects
    } catch (err) {
        throw err
    }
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

async function editProject(proId: string, ownerId: string, input: NewProjectInput) {
    try {
        return await projectModel.updateProject(proId, ownerId, input )
    } catch(err) {
        throw err
    }
}

async function deleteProject(proId: string, ownerId: string) {
    try {
        return await projectModel.deleteProject(proId, ownerId)
    } catch(err) {
        throw err
    }
}


export default {
    getAllProjects,
    createNewProject,
    editProject,
    deleteProject
}
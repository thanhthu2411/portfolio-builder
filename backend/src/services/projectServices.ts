import {AppError} from "../errors/AppError.js";
import projectModel from "../models/projectModel.js";
import type {NewProjectInput} from "../validation/project.js";
import type {ProjectDoc, UserDoc} from "../types.js";
import {ObjectId, type WithId} from "mongodb";


function toProject(doc: WithId<ProjectDoc>) {
    const {_id, ...rest} = doc
    return { _id: _id.toString(), ...rest }
}

async function getAllProjects(ownerId: string) {
    try {
        const projects = await projectModel.findAllProjects(ownerId)
        return projects.map(toProject)
    } catch (err) {
        throw err
    }
}

async function getProjectById(proId: string, ownerId: string) {
    if (!ObjectId.isValid(proId)) throw new AppError("Invalid project id", 400);
    try {
        const project = await projectModel.findProjectById(proId, ownerId)
        if (!project) throw new AppError("Project not found", 404)
        return toProject(project)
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
    if (!ObjectId.isValid(proId)) throw new AppError("Invalid project id", 400);
    try {
        const project = await projectModel.updateProject(proId, ownerId, input )
        if (!project) throw new AppError("Project not found", 404)
        return toProject(project)
    } catch(err) {
        throw err
    }
}

async function deleteProject(proId: string, ownerId: string) {
    if (!ObjectId.isValid(proId)) throw new AppError("Invalid project id", 400);
    try {
        const deletedCount = await projectModel.deleteProject(proId, ownerId)
        if (!deletedCount || deletedCount === 0) throw new AppError("Failed to delete project", 404)
    } catch(err) {
        throw err
    }
}


export default {
    getAllProjects,
    createNewProject,
    editProject,
    deleteProject,
    getProjectById
}
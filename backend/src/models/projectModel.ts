import mongoDb from "../db/connect.js"
import type {Project} from "../types.js"
import {ObjectId} from "mongodb";

type ProjectDoc = Omit<Project, '_id'>

async function findAllProjects (owerId: string) {
    
}
async function findProjectById (projectId: string) {
    
}
async function insertNewProject (doc: ProjectDoc) {
    
}



export default {
    findAllProjects,
    findProjectById,
    insertNewProject
}


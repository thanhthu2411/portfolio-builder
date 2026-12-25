import 'dotenv/config'
import mongoDb from "../src/db/connect.js"
import {ObjectId} from "mongodb";

interface PlaygroundDoc {
    title: string
    tags: string[]
    views: number
    createdAt: Date
}

const daysAgo = (n: number) => new Date(Date.now() - n * 24 * 60 * 60 * 1000)

const seedProjects = async () => {
    const col = mongoDb.getDb().collection("playground")

    await col.deleteMany({}) // only wipes the playground collection

    return col.insertMany([
        { title: "Portfolio Site",  tags: ["web", "svelte", "typescript"], views: 120, createdAt: daysAgo(30) },
        { title: "Weather App",     tags: ["app", "api", "javascript"],    views: 45,  createdAt: daysAgo(25) },
        { title: "Pay Attention",   tags: ["app", "python"],               views: 80,  createdAt: daysAgo(20) },
        { title: "Space Shooter",   tags: ["game", "python"],              views: 200, createdAt: daysAgo(18) },
        { title: "Recipe Finder",   tags: ["web", "api", "react"],         views: 60,  createdAt: daysAgo(14) },
        { title: "Chat Server",     tags: ["backend", "node", "typescript"], views: 35, createdAt: daysAgo(10) },
        { title: "Todo CLI",        tags: ["cli", "python"],               views: 5,   createdAt: daysAgo(7) },
        { title: "Budget Tracker",  tags: ["app", "web", "typescript"],    views: 95,  createdAt: daysAgo(5) },
        { title: "Puzzle Game",     tags: ["game", "javascript"],          views: 150, createdAt: daysAgo(3) },
        { title: "Photo Gallery",   tags: ["web", "svelte", "api"],        views: 0,   createdAt: daysAgo(1) },
    ])
}

const insertProjects = async () => {
    const projectCollection = mongoDb.getDb().collection("playground")
    const projects = await projectCollection.insertMany([
        {title: "Game", tags: ["game"]},
        {title: "Pay Attention", tags: ["app", "Python"]}
    ])
    return projects
}

const findProject = async () => {
    const projectCollection = mongoDb.getDb().collection("playground")
    const found = projectCollection.find({title: "Game"}).toArray()
    return found
}

const findProjectWithIn = async () => {
    const projectCollection = mongoDb.getDb().collection("playground")
    return await  projectCollection.find({tags: {$in: ["web", "api"]}}).toArray()
}

const findProjectWithOr = async () => {
    const projectCollection = mongoDb.getDb().collection("playground")
    return await  projectCollection.find({$or: [
            {tags: {$all: ["app", "python"]}},
            {tags: {$all: ["game", "javascript"]}}
        ]}).toArray()
}
const sortProject = async () => {
    const projectCollection = mongoDb.getDb().collection("playground")
    return await  projectCollection.find({}).project({ title: 1, _id: 1 }).sort({createdAt: -1}).skip(4).limit(4).toArray()
}

const updateProject = async () => {
    const col = mongoDb.getDb().collection("playground")
    return await col.updateOne({_id: new ObjectId('6b2cc1d7ff51f2d9f44a56c7')}, {$set: {title: "Python application 2026"}})
}

const updateProjectWithPush = async () => {
    const col = mongoDb.getDb().collection<PlaygroundDoc>("playground")
    return await col.updateOne({_id: new ObjectId('6b2cc1d7ff51f2d9f44a56c7')}, {$pull: {tags: "Python"}})
}

const updateManyProjects = async () => {
    const col = mongoDb.getDb().collection<PlaygroundDoc>("playground")
    return await col.updateMany({}, {$inc: {views: 1}})
}

const deleteProject = async () => {
    const col = mongoDb.getDb().collection("playground")
    return await col.deleteMany({views: 1})
}



const init = async () => {
    try {
        await mongoDb.initDb()
        const result = await deleteProject()
        console.log(result.deletedCount)
    } finally {
        await mongoDb.closeDb()
    }
}

init()
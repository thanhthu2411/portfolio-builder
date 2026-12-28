import {MongoClient, ServerApiVersion} from "mongodb";

let db: MongoClient | null = null

const uri = process.env.MONGO_URI
const dbName = process.env.MONGO_DATABASE

if (!uri) {
    throw new Error("MONGODB_URI is missing")
}

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true
    }
})
const initDb = async () => {
    if(db) {
        console.log("Db is already initialized")
        return
    }
    
    try {
        await client.connect()
        db = client
        console.log("Connected to Mongodb!")
    } catch(err) {
        console.error(err)
        throw(err)
    }
}

const getDb = () => {
    if (!db) {
        throw Error("Db not initialized")
    }
    return db.db(dbName)
}

const addIndexes = async () => {
    const usersColl = getDb().collection("users")
    const proColl = getDb().collection("projects")
    await Promise.all([
        usersColl.createIndex({email: 1}, {unique: true}, {}),
        usersColl.createIndex({username: 1}, {unique: true}, {}),
        proColl.createIndex({ownerId: 1}, {unique: true}, {}),
    ])
}

const closeDb = async () => {
    if(db) {
        try {
            await db.close()
        } finally {
            db = null
        } 
    }
}

export default {
    initDb,
    getDb,
    addIndexes,
    closeDb
}
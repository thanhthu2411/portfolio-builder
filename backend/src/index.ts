import app from "./app.js"
import mongoDb from "./db/connect.js"

const port = process.env.PORT || 3000

const start = async () => {
    try {
        await mongoDb.initDb()
        await mongoDb.addIndexToUser()
        app.listen(port, () => {
            console.log(`Server running on http://localhost:${port}`)
        })
    } catch(err) {
        console.error("Failed to start server: ", err)
        process.exit(1); //stop the program
    }
}

start()


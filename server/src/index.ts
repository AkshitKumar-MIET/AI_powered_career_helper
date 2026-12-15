import express from "express"
import dotenv from "dotenv"
import connectDb from "./config/db.js"
import userRoutes from "./routes/user.js"

dotenv.config()
await connectDb()

const app = express()
app.use(express.json({limit: "10mb"}))
app.use(express.urlencoded({extended: true, limit: "10mb"}))

app.use("/api/user", userRoutes)

app.listen(process.env.PORT, () => {
    console.log(`server is running on ${process.env.PORT}`)
})
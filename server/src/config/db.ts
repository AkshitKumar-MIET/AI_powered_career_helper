import mongoose from "mongoose"

const connectDb = async() => {
    try {
        await mongoose.connect(process.env.MONGODB_URI as string,{
            dbName: process.env.DBNAME as string
        })

        console.log("Connected to db")
    } catch (error) {
        console.log(error)
    }
}

export default connectDb
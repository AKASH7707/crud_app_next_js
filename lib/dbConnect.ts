import mongoose from "mongoose";

const connectionString = process.env.connectionString as string


const dbConnect = async () => {
    try {
        await mongoose.connect(connectionString);
        console.log("Successfully connected to MongoDB")
    } catch (error) {
        console.log(error);
    }
}

export default dbConnect
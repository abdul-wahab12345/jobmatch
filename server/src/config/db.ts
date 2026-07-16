import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI! as string);
        console.log(`mongodb is connected at ${conn.connection.host}`);
    } catch (error: any) {
        console.log(error.message);
        process.exit(1);
    }
}
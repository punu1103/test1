import mongoose from "mongoose";
import dotenv from 'dotenv';;
dotenv.config();

const connectDB = ()=>{
    mongoose.connect(process.env.MONGO_URL).then(
        ()=>{
            console.log("Mongodb connected successfully to server")
        }
    ).catch((err)=>{
console.error("MOngodb connection error:",err)
    })
}

export default connectDB
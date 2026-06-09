import mongoose from "mongoose"
import dotenv from "dotenv"
dotenv.config()
const connectDb =  async ()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URL)
        console.log(" Database connected")
    }
    catch(err){
        console.log(`Database error ${err}`)
    }
 }
export default connectDb
import mongoose from "mongoose";
import { configDotenv } from "dotenv";

const connectDB=()=>{
   try {
     mongoose.connect(process.env.MONGOURI)
     console.log('Connect database', process.env.MONGOURI);
     
   } catch (error) {
    console.log('error on connect database', error.message);
    
    
   }
}

export default connectDB
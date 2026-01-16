const mongoose = require("mongoose")

const connectDB =async()=>{

    try{
        await mongoose.connect(process.env.MONGO_URL,{})
        console.log("MongoDB connected")
    }
    catch(err){
        console.log("error connecting")
        console.error(err.message); 
        process.exit(1);
    }
}

module.exports=connectDB;
import mongoose from "mongoose";

export async function connect(){
    try{
        await mongoose.connect(process.env.Mongo_URL!)
        const connection = mongoose.connection;
        connection.on('connected', ()=>{
            console.log("Mongo DB connected successfully!");
        })
        connection.on('error',(err)=>{
            console.log("Mongo DB connection error. Please make sure mongo db is runnning."+ err);
            process.exit()
        })
    }catch(err){
        console.log("Something goes wrong!");
        console.log(err);
    }
}

// export default connectionToDatabase
import mongoose from "mongoose";



const dbtodo = async () =>{
    try {
        await mongoose.connect(process.env.URI_DB);
        console.log("database connected");
        
    } catch (error) {
        console.log(error);
        
    }
}


export default dbtodo;



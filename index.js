import express from "express"
import mongoose from "mongoose"
import dotenv from "dotenv"

const app = express();// express app instance
dotenv.config(); //load the enviroment variable

const PORT = process.env.PORT || 7000; 
const MONGOURL = process.env.MONGO_URL; //

mongoose.connect(MONGOURL).then(()=>{
    console.log('database is connected successfully');
    app.listen(PORT, () => {
        console.log(`server is running on port ${PORT}`);
    });
})
.catch((error)=> console.log(error));

const userSchema = new mongoose.Schema({
    name: String,
    age: Number,
});

const UserModel = mongoose.model("users",userSchema)

// request to display data from database
app.get("/getUsers", async(req, res)=>{
    const userData = await UserModel.find();
    res.json(userData);
});
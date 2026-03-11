const mongoose=require("mongoose");

const dbConnect=async ()=>{

    await mongoose.connect("mongodb://prachighadge26_db_user:URHYRPj4YcFI4kS9@ac-buibf5s-shard-00-00.4hjmdgp.mongodb.net:27017,ac-buibf5s-shard-00-01.4hjmdgp.mongodb.net:27017,ac-buibf5s-shard-00-02.4hjmdgp.mongodb.net:27017/?ssl=true&replicaSet=atlas-f399mj-shard-0&authSource=admin&appName=intern")
        .then(()=>{
            console.log("database connected successfully")
        })
        .catch((err)=>{
            console.log(err);
        })
}

module.exports=dbConnect;
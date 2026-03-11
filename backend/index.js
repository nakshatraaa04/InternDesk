
const express = require("express");
const dbConnect = require("./database");
const router = require("./route/taskRoute");

dbConnect();

const port = 3000;

const app = express();
app.use(express.json());

app.get("/",(req,res)=>{
    res.send("task reporting backend is working")
})

app.use("/task", router);

app.listen(port, () => {
    console.log(`server is listening on port ${port}`);
});
const task = require("../model/tasks");


// ADD TASK
const handleAddTaskController = async (req, res) => {
    try {

        const data = req.body;

        if (!data.TaskTitle || !data.Description) {
            return res.status(400).json({
                Message: "Task title and description required",
                Success: false
            });
        }

        const taskData = await task.insertOne(data);

        if (taskData) {
            return res.status(200).json({
                Message: "Task added successfully",
                Success: true
            });
        }

    } catch (err) {
        return res.status(500).json({
            Message: err.message,
            Success: false
        });
    }
};



// GET ALL TASKS
const handleTaskListController = async (req, res) => {
    try {

        const tasklist = await task.find({});

        if (tasklist) {
            return res.status(200).json({
                Message: "Tasks fetched successfully",
                Success: true,
                TaskList: tasklist,
                TotalTasks: tasklist.length
            });
        }

        return res.status(400).json({
            Message: "Tasks not found",
            Success: false
        });

    } catch (err) {
        return res.status(500).json({
            Message: err.message,
            Success: false
        });
    }
};

//get one task 
const handleFindTaskController=async(req,res)=>{
    try{
        const data=req.body;
        console.log(data);

        const b=await task.find({_id:data.Id});

        if(b){
           return res.status(200).json({Message:" details fetched successfully",Success:true,
            task:b
           })
        } 
           return res.status(400).json({Message:" task not found",Success:false})
        } catch(err){
     return res.status(500).json({Message:err.message,Success:false})
        }
    }




// UPDATE TASK
const handleUpdateTaskController = async (req, res) => {
    try {

        const data = req.body;

        const updateTask = await task.updateOne(
            { _id: data.Id },
            { $set: data }
        );

        if (updateTask) {
            return res.status(200).json({
                Message: "Task updated successfully",
                Success: true
            });
        }

        return res.status(400).json({
            Message: "Task not updated",
            Success: false
        });

    } catch (err) {
        return res.status(500).json({
            Message: err.message,
            Success: false
        });
    }
};

//search task
const handleSearchTaskController = async (req, res) => {
    try {

        const title = req.query.title;

        const tasks = await task.find({
            TaskTitle: { $regex: title, $options: "i" }
        });

        if (tasks.length > 0) {
            return res.status(200).json({
                Message: "Tasks found",
                Success: true,
                TaskList: tasks
            });
        }

        return res.status(404).json({
            Message: "No tasks found",
            Success: false
        });

    } catch (err) {
        return res.status(500).json({
            Message: err.message,
            Success: false
        });
    }
};

//filter by priority or status
const handleFilterTaskController = async (req, res) => {
    try {

        const { status, priority } = req.query;

        let filter = {};

        if (status) {
            filter.Status = { $regex: status, $options: "i" };
        }

        if (priority) {
            filter.Priority =  { $regex: priority, $options: "i" };
        }

        const tasks = await task.find(filter);

        if (tasks.length > 0) {
            return res.status(200).json({
                Message: "Filtered tasks fetched successfully",
                Success: true,
                TaskList: tasks,
                TotalTasks: tasks.length
            });
        }

        return res.status(404).json({
            Message: "No tasks found",
            Success: false
        });

    } catch (err) {
        return res.status(500).json({
            Message: err.message,
            Success: false
        });
    }
};

// DELETE TASK
const handleDeleteTaskController = async (req, res) => {
    try {

        const data = req.body;

        const deleteTask = await task.deleteOne({ _id: data.Id });

        if (deleteTask) {
            return res.status(200).json({
                Message: "Task deleted successfully",
                Success: true
            });
        }

        return res.status(400).json({
            Message: "Task not found",
            Success: false
        });

    } catch (err) {
        return res.status(500).json({
            Message: err.message,
            Success: false
        });
    }
};



module.exports = {
    handleAddTaskController,
    handleTaskListController,
    handleFindTaskController,
    handleUpdateTaskController,
    handleSearchTaskController,
    handleFilterTaskController,
    handleDeleteTaskController
};
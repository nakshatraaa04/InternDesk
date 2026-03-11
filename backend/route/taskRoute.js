const express = require("express");

const {
    handleAddTaskController,
    handleTaskListController,
    handleFindTaskController,
    handleUpdateTaskController,
    handleSearchTaskController,
    handleFilterTaskController,
    handleDeleteTaskController
} = require("../controller/taskController");

const router = express.Router();

router.post("/addTask", handleAddTaskController);
router.get("/getTasks", handleTaskListController);
router.get("/findTask", handleFindTaskController);
router.put("/updateTask", handleUpdateTaskController);
router.get("/searchTask",handleSearchTaskController);
router.get("/filterTask", handleFilterTaskController);
router.delete("/deleteTask", handleDeleteTaskController);

module.exports = router;
//import packages
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

//Declare variables
const server =express();
const port = 4000;
const databaseAddress = "mongodb://localhost:27017/task-manager";

//Middlewares
server.use(cors());
server.use(express.json());

//Database connection
mongoose.connect(databaseAddress)
.then(()=>console.log("Database connected successfully"))
.catch((error)=>console.log("Error connecting to database" + error));

//Database scheme and model
const taskSchema = new mongoose.Schema({
    text:{type: String, required: true},
    date:{type: Date , required: true},
    status: {type: String ,required: true},
});

const Task = mongoose.model("Task" , taskSchema);

//CRUD operations(requests)
//Get tasks
server.get("/tasks" , async(req , res)=> {
    try{
        const tasks = await Task.find();
        res.status(200).json(tasks)
    } catch (error) {
        res.status(500).json({error : error.message})
    }
});

// //Create task(Post request)
// server.post("/tasks", async (req,res) => {
//     try{
//         const newTask = await Task.create(req.body);
//         res.status(201).json({
// message: "Task created successfully",
// newTask,
//         });
//     } catch (error) {
//         res.status(400).json({error: error.message});
//     }
// });





server.post("/tasks", async (req , res) => {
try {
    const{ text, date, status } =req.body;
    const task = new Task({text, date, status});
    const newTask = await task.save();
    res.status(201).json({ message: "Task created successfully", newTask });
} catch (error) {
    res.status(400).json({error: error.message});
}
});

//Update entire task (put request)
server.put("/tasks/:id", async(req, res) => {
  try{
    const {text, date, status} = req.body;
    const updatedTask = await Task.findByIdAndUpdate(req.params.id, {text, date, status}, {
      new: true,
      runValidators: true  
    });
    if(!updatedTask){
        res.status(404).json({error: "Unable to find task"});
    }
    
  }  catch(error) {
    res.status(400).json({error: error.message})
  }
})

// delete task (delete request)
server.delete("/tasks/:id" , async (req, res) => {
  try {
    const deletedTask = await Task.findByIdAndDelete(req.params.id);
    if (!deletedTask) {
      return res.status(404).json({error : "Task not found"});
    }
    res.status(200).json({ message: "Task deleted successfully" ,deletedTask})
  } catch (error) {
    res.status(500).json({error: error.message})
  }
});


//Server function
server.listen(port, ()=>{
    console.log("server running at http://localhost:" +port)
})
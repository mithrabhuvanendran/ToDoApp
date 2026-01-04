import express from "express"
import GetAllToDos from "../controllers/GetAllToDos.js"
import CreateToDo from "../controllers/CreateToDo.js"
import GetToDoById from "../controllers/GetToDoById.js"
import UpdateToDo from "../controllers/UpdateToDo.js"
import DeleteToDo from "../controllers/DeleteToDo.js"
import ToggleComplete from "../controllers/ToggleComplete.js"

const router = express.Router()

// Get all todos
router.get("/", GetAllToDos)

// Create todos
router.post("/", CreateToDo)

// Update ToDo
router.put("/:id", UpdateToDo)

// Delete ToDo
router.delete("/:id", DeleteToDo)

// Toggle Complete
router.patch("/:id/toggle", ToggleComplete)

export default router
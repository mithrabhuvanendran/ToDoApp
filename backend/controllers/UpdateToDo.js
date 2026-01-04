import ToDo from "../models/ToDo.js"

const UpdateToDo = async (req, res) => {
    try {
        const tasks = await ToDo.findById(req.params.id)

        if(!tasks) {
            return res.status(404).json({message: "Task not found."})
        }

        tasks.title = req.body.title || tasks.title
        tasks.description = req.body.description !== undefined ? req.body.description : tasks.description
        tasks.completed = req.body.completed !== undefined ? req.body.completed : tasks.completed

        const updateTask = await tasks.save()
        res.json(updateTask)
    } catch (error) {
        console.error(error);
        res.status(500).json({message: error.message})
    }
}

export default UpdateToDo
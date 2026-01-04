import ToDo from "../models/ToDo.js"


const GetToDoById = async (req, res) => {
    try {
        const tasks = await ToDo.findById(req.params.id)
        if(!tasks) {
            return res.status(404).json({message: "Task not found."})
        }

        res.json(tasks)
    } catch (error) {
        console.error(error);
        res.status(500).json({message: error.message})
    }
}

export default GetToDoById
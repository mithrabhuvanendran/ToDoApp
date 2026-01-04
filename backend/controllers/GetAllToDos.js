import ToDo from "../models/ToDo.js"


const GetAllToDos = async (req, res) => {
    try {
        const tasks = await ToDo.find().sort({createdAt: -1})
        res.json(tasks)
    } catch (error) {
        console.error(error);
        res.status(500).json({message: error.message})
    }
}

export default GetAllToDos
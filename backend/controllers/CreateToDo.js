import ToDo from "../models/ToDo.js"

const CreateToDo = async (req, res) => {
    try {
        const tasks = await ToDo.create({
            title: req.body.title,
            description: req.body.description
        })

        const savedTask = await tasks.save()
        res.status(201).json(savedTask)
    } catch (error) {
        console.error(error);
        res.status(500).json({message: error.message})
    }
}

export default CreateToDo
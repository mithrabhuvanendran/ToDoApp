import ToDo from "../models/ToDo.js";

const DeleteToDo = async (req, res) => {
  try {
    const tasks = await ToDo.findById(req.params.id);

    if (tasks) {
        await tasks.deleteOne()
        res.json({message: "Task removed successfully."})
    } else {
      return res.status(404).json({ message: "Task not found" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({message: error.message})
  }
};

export default DeleteToDo;

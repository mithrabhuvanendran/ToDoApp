import ToDo from "../models/ToDo.js";

const ToggleComplete = async (req, res) => {
  try {
    const tasks = await ToDo.findById(req.params.id);

    if (!tasks) {
      return res.status(404).json({ message: "Task not found." });
    }

    tasks.completed = !tasks.completed;
    tasks.updatedAt = Date.now();

    const updatedTasks = await tasks.save();
    res.json(updatedTasks);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

export default ToggleComplete;

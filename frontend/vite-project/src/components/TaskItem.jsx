import React, { useContext } from "react";
import EditTaskForm from "./EditTaskForm.jsx";
import { Check, Edit2, Trash2 } from "lucide-react";
import { GlobalContext } from "../Context/Context.jsx";
import { useDispatch } from "react-redux";
import { DeleteToDo, ToggleTasks } from "../redux/thunk/todosThunk.js";

const TaskItem = ({ task }) => {
  const { editingTask, setEditingTask } = useContext(GlobalContext);
  const dispatch = useDispatch();

  const handleToggle = () => {
    dispatch(ToggleTasks(task._id));
  };

  const handleDelete = () => {
    dispatch(DeleteToDo(task._id));
  };

  return (
    <div
      className={`bg-gray-800 border border-gray-700 rounded-lg shadow-lg p-6 transition duration-200 hover:shadow-xl hover:border-gray-600 ${
        task.completed ? "opacity-70" : ""
      }`}
    >
      {/* Conditional rendering */}
      {/*<EditTaskForm/>*/}
      {editingTask === task._id ? (
        <EditTaskForm id={task._id} />
      ) : (
        <div className="flex items-center justify-between">
          {/* Left side checkbox + Details */}
          <div className="flex items-start space-x-3 flex-1">
            <button
              onClick={handleToggle}
              className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-duration-200 ${
                task.completed ? "bg-green-500" : ""
              }`}
            >
              {task.completed && <Check size={16} />}
            </button>

            {/* Task info */}
            <div className="flex-1">
              <h3
                className={`text-lg font-medium ${
                  task.completed ? "text-gray-400 inline-through" : "text-white"
                }`}
              >
                {task.title}
              </h3>
              {task.description && (
                <p
                  className={`mt-1 ${
                    task.completed ? "text-gray-500" : "text-gray-300"
                  }`}
                >
                  {task.description}
                </p>
              )}

              {/* Created and updated timestamps */}
              <p className="text-sm text-gray-500 mt-2">
                Created: {new Date(task.createdAt).toLocaleDateString()}
                {task.updatedAt !== task.createdAt && (
                  <span>
                    . Updated: {new Date(task.updatedAt).toLocaleDateString()}
                  </span>
                )}
              </p>
            </div>
          </div>

          {/* Rightside actions */}
          <div className="flex items-center space-x-2 ml-4">
            {/* Edit button */}
            <button
              onClick={() => setEditingTask(task._id)}
              className="p-2 text-gray-400 hover:text-green-400 hover:bg-green-500/10 rounded-lg transition duration-200"
            >
              <Edit2 size={18} />
            </button>
            {/* Delete button */}
            <button
              onClick={handleDelete}
              className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition duration-200"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskItem;

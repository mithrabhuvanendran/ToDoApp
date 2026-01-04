import { Plus, X } from "lucide-react";
import React, { useContext, useState } from "react";
import { GlobalContext } from "../Context/Context";
import { useDispatch, useSelector } from "react-redux";
import { CreateToDo } from "../redux/thunk/todosThunk";

const TaskForm = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const { showForm, setShowForm } = useContext(GlobalContext);
  const dispatch = useDispatch()

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(CreateToDo({title, description}))

    setTitle("")
    setDescription("")
  };

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl text-white">Add New Task</h2>

        <button
          onClick={() => setShowForm(false)}
          className="text-gray-400 hover:text-red-500 transition"
        >
          <X size={26} />
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="space-y-4">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task title.........."
            className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />

          <textarea
            placeholder="Task description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
            rows={4}
          ></textarea>

          <div className="flex gap-3">
            <button
              type="submit"
              className="flex-1 bg-linear-to-r from-green-600 to-emerald-600 text-white px-4 py-3 rounded-lg flex items-center justify-center gap-2 hover:from-green-500 hover:to-emerald-500 transition"
            >
              <Plus /> Add New Task
            </button>
            <button type="button" onClick={() => setShowForm(false)} className="flex-1 bg-gray-700 text-gray-300 py-3 rounded-lg hover:bg-gray-600 transition">
              Cancel
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default TaskForm;

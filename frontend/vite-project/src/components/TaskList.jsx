import React, { useContext, useEffect } from "react";
import TaskItem from "./TaskItem.jsx";
import { GlobalContext } from "../Context/Context.jsx";
import {useDispatch, useSelector} from "react-redux"
import { FetchAllToDos} from "../redux/thunk/todosThunk.js";

const TaskList = () => {
  // const { tasks} = useContext(GlobalContext);
  const { filter } = useContext(GlobalContext);
  const dispatch = useDispatch()
  const {tasks, loading, error} = useSelector((state) => state.todo)

  useEffect(() => {
    dispatch(FetchAllToDos())
  }, [dispatch])

  if (loading) {
    return (
      <div className="text-center">
        {/* <div className='inline-block '></div> */}
        <p>Loading tasks...</p>
      </div>
    );
  }

  if(tasks.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-400 text-lg">No tasks found, try adding one!</p>
      </div>
    )
  }

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  return (
    <div className="space-y-4">
      {filteredTasks.map((task) => {
        console.log(task);
        return <TaskItem key={task._id} task={task} />;
      })}
    </div>
  );
};

export default TaskList;

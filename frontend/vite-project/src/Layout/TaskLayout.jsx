import React, { useContext } from 'react'
import Header from '../components/Header'
import FilterButtons from '../components/FilterButtons'
import TaskList from '../components/TaskList'
import TaskForm from '../components/TaskForm'
import { GlobalContext } from '../Context/Context'
import Stats from '../components/Stats'

const TaskLayout = () => {
      const {showForm, setShowForm} = useContext(GlobalContext)
  return (
    <>
    <div className="min-h-screen bg-linear-to-br from-gray-900 via-gray-800 to-gray-900 px-8 py-8">
        <div className="max-w-4xl mx-auto">
          <Header />

          <Stats/>

          {/* Add New Task button */}
          <div className="flex justify-end mb-4">
            <button onClick={() => setShowForm(true)} className="px-4 py-2 bg-green-700 text-white rounded-lg shadow-lg hover:bg-green-900 transition">
              + Add New Task
            </button>
          </div>

          <FilterButtons/>
          <TaskList/>
          {/* Dark full screen modal */}
          {/* Conditional rendering */}
          {showForm && <div className="fixed inset-0 bg-black/80 backdrop-blur[10px] flex items-center justify-center z-50">
            {/* Task Form */}
            <div className="w-full max-w-3xl p-8">
              <TaskForm/>
            </div>
          </div>}
          
        </div>
      </div>
    </>
  )
}

export default TaskLayout
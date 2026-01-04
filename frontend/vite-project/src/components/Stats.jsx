import React, { useContext } from 'react'
import { useSelector } from 'react-redux'

const Stats = () => {
    // const {tasks, setTasks} = useContext(GlobalContext)
    const {tasks} = useSelector((state) => state.todo)

    const stats = {
        total: tasks.length,
        completed: tasks.filter((task) => task.completed).length,
        pending: tasks.filter((task) => !task.completed).length
    }
  return (
    <>
    <div className='grid grid-cols-1 md:grid-cols-3 gap-4 mb-4'>
        <div className='bg-gray-800 border border-gray-700 rounded-lg shadow-lg p-6 text-center'>
            <div className='text-3xl font-bold text-green-400'>{stats.total}</div>
            <div className='text-gray-200'>Total Tasks</div>
        </div>

        <div className='bg-gray-800 border border-gray-700 rounded-lg shadow-lg p-6 text-center'>
            <div className='text-3xl font-bold text-green-400'>{stats.completed}</div>
            <div className='text-gray-200'>Completed</div>
        </div>

        <div className='bg-gray-800 border border-gray-700 rounded-lg shadow-lg p-6 text-center'>
            <div className='text-3xl font-bold text-green-400'>{stats.pending}</div>
            <div className='text-gray-200'>Pending</div>
        </div>

    </div>
    </>
  )
}

export default Stats
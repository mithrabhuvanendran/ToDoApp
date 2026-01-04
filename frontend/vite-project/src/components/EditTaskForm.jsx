import { Check, X } from 'lucide-react'
import React, { useContext, useState } from 'react'
import { GlobalContext } from '../Context/Context'
import { useDispatch } from 'react-redux'
import {  UpdateToDo } from '../redux/thunk/todosThunk'

const EditTaskForm = ({id}) => {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const dispatch = useDispatch()
  const {setEditingTask} = useContext(GlobalContext)

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(UpdateToDo({id, 
      todoData: {title, description}}))
    setEditingTask(null)
  }

  return (
    <form onSubmit={handleSubmit} action="">
    <div className='space-y-4'>
        <input type="text" onChange={(e) => setTitle(e.target.value)} className='w-fit px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white' required />

        <textarea rows={3} onChange={(e) => setDescription(e.target.value)} className='w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white resize-none'></textarea>

        <div className='flex items-center space-x-2'>
            <button type='submit' className='px-4 py-2 bg-gray-700 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-600 flex items-center gap-2'> Update</button>
            <button type='button' onClick={() => setEditingTask(null)} className='px-4 py-2 bg-gray-700 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-600 flex items-center gap-2'><X size={16}/> Cancel</button>
        </div>
    </div>
    </form>
  )
}

export default EditTaskForm
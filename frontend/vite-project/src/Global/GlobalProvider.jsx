import React, { useState } from 'react'
import { GlobalContext } from '../Context/Context'

const GlobalProvider = ({children}) => {
    const [showForm, setShowForm] = useState(false)
    // const [tasks, setTasks] = useState([])
    const [filter, setFilter] = useState("all");
    // const [loading, setLoading] = useState(false)
    const [editingTask, setEditingTask] = useState(null)
  return (
    <>
        <GlobalContext.Provider value={{showForm, setShowForm, filter, setFilter, editingTask, setEditingTask}}>{children}</GlobalContext.Provider>
    </>
  )
}

export default GlobalProvider
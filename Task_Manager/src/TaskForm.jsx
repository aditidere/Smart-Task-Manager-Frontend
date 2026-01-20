import React from 'react'
import { useState } from 'react'
const TaskForm = (props) => {
    const [task, setTask] = useState('')

    function submitTask(){
      props.handleTaskSubmit(task);
      setTask('');
    }

    
  return (
    <div>
        <input type="text" placeholder="Enter task" value={task} onChange={(e) => setTask(e.target.value)} />
        <p>{task}</p>
       <button onClick={submitTask}>Add</button>
    </div>
  )
}

export default TaskForm
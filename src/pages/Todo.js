import React,{useState} from 'react'

export default function Todo() {
const [task,setTask]=useState([]);
const [newTask, setNewTask] = useState('');
// Function to handle input change
const handleChange=(event)=>{
  setNewTask(event.target.value);
}
// Function to handle adding a new task
const handleAddTask=()=>{
  if(newTask===''){
    alert("Task can't be empty");
    return;
  }
  setTask([...task,newTask]);
  
}

// Function to handle deleting a task
const handleDeleteTask=(e)=>{
  let taskname=e.target;
  let deteledTask=taskname.closest("tr");
  deteledTask.remove();
}
  return (
    <>
    <h2 className='text-center'>To-do List</h2>
    <form className='my-box'>
  <div className="mb-3 mt-2">
    <label  className="form-label">Enter Task</label>
    <input type="text" className="form-control" name="task"  onChange={handleChange} placeholder='Enter Task'  />
    <p>{task.task}</p>
   
  
 
  <button type="button" className="btn btn-primary" onClick={handleAddTask}>Add Task</button>
  </div>
</form>

 <table className="table">
  <thead>
    <tr>
      <th scope="col">Sr no</th>
      <th scope="col">Task Name</th>
      
      <th scope="col">Action</th>
    </tr>
  </thead>
  <tbody>
    {
      task.map((cv,idx)=>{
        return(<tr key={idx}>
      <th scope="row">{idx+1}</th>
      <td>{cv}</td>
      <td><button type="button" className="btn btn-danger" onClick={handleDeleteTask}>Delete</button></td>
    </tr>
        )
      })
    }
    
   
    
  </tbody>
</table>
  
    </>
  )
}

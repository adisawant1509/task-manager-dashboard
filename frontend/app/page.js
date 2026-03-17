"use client"
import { useEffect, useState } from "react"

export default function Home() {

const [tasks,setTasks]=useState([])
const [title,setTitle]=useState("")
const [description,setDescription]=useState("")
const [priority,setPriority]=useState("low")

const fetchTasks=async()=>{
const res=await fetch("http://127.0.0.1:8000/tasks")
const data=await res.json()
setTasks(data)
}

useEffect(()=>{
fetchTasks()
},[])

const addTask=async()=>{
await fetch("http://127.0.0.1:8000/tasks",{
method:"POST",
headers:{ "Content-Type":"application/json"},
body:JSON.stringify({
title,
description,
status:"pending",
priority
})
})
fetchTasks()
}

const deleteTask=async(id)=>{
await fetch(`http://127.0.0.1:8000/tasks/${id}`,{
method:"DELETE"
})
fetchTasks()
}

const updateStatus=async(id,status)=>{
await fetch(`http://127.0.0.1:8000/tasks/${id}`,{
method:"PUT",
headers:{ "Content-Type":"application/json"},
body:JSON.stringify({
title:"updated",
description:"updated",
status,
priority:"medium"
})
})
fetchTasks()
}

return (

<div className="p-10">

<h1 className="text-3xl font-bold mb-6">Task Dashboard</h1>

<div className="mb-6">

<input
className="border p-2 mr-2"
placeholder="Title"
onChange={(e)=>setTitle(e.target.value)}
/>

<input
className="border p-2 mr-2"
placeholder="Description"
onChange={(e)=>setDescription(e.target.value)}
/>

<select
className="border p-2 mr-2"
onChange={(e)=>setPriority(e.target.value)}
>
<option>low</option>
<option>medium</option>
<option>high</option>
</select>

<button
className="bg-blue-500 text-white p-2"
onClick={addTask}
>
Add Task
</button>

</div>

<table className="border w-full">

<thead>

<tr className="bg-gray-200">
<th>ID</th>
<th>Title</th>
<th>Status</th>
<th>Priority</th>
<th>Action</th>
</tr>

</thead>

<tbody>

{tasks.map(task=>(
<tr key={task.id}>

<td>{task.id}</td>

<td>{task.title}</td>

<td>

<select
value={task.status}
onChange={(e)=>updateStatus(task.id,e.target.value)}
>
<option>pending</option>
<option>in_progress</option>
<option>completed</option>
</select>

</td>

<td>{task.priority}</td>

<td>

<button
className="bg-red-500 text-white p-1"
onClick={()=>deleteTask(task.id)}
>
Delete
</button>

</td>

</tr>
))}

</tbody>

</table>

</div>
)
}
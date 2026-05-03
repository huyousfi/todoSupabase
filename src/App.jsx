import React, {useState, useEffect, use} from 'react'
import { supabase } from '../src/config/supabase/supabase'

function App() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [todo, setTodo] = useState([])

const addtodos = async (e) => {
  e.preventDefault()
const {data , error} = await supabase
.from (`todos`)
.insert([{ Title: title , Desc: description}])
.select()
if (error )
 {
  console.log(error);
 }else {
  console.log (data);
  }
}
 

const fechtTodos = async () => {
  const {data , error } = await supabase
  .from(`todos`)
  .select(`*`)
  .order (`created_at`, {ascending: false})
  if (error) {
    console.log(error);
  } else {
    console.log(data);
    setTodo(data);
  }
}
useEffect(() => {
  fechtTodos();
}, [])













return (
    <>
    <h1>Todo App</h1>
      <form onSubmit={addtodos}>
      <input type="text" placeholder='Add Todos' onChange={(e) => setTitle(e.target.value)} />
      <button>Add todo</button>
      <br />
      <textarea placeholder='Description' onChange={(e) => setDescription(e.target.value)} />
      </form>


{ todo.length > 0 ? todo.map((item) => {
  return ( <div key={item.id}>
    <h2>{item.Title}</h2>
    <p>{item.Desc}</p>
  </div>
) }) : <p>No todos found</p>}
    </>
  )
}



export default App
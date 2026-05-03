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

//delete todos

const deleteTodo = async (id) => {
  const {error} = await supabase
  .from(`todos`)
  .delete()
  .eq(`id`, id)
  if (error) {
    console.log(error);
  } else {
    fechtTodos();
  }
}











return (
    <>
  <div style={{ textAlign: "center", fontFamily: "Arial, sans-serif" }}>
    
    <h1 style={{ color: "#333" }}>Todo App</h1>

    <form 
      onSubmit={addtodos} 
      style={{ 
        marginBottom: "20px",
        padding: "15px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        display: "inline-block",
        backgroundColor: "#f9f9f9"
      }}
    >
      <input 
        type="text" 
        placeholder="Add Todos" 
        onChange={(e) => setTitle(e.target.value)} 
        style={{
          padding: "8px",
          margin: "5px",
          width: "200px",
          borderRadius: "5px",
          border: "1px solid #ccc"
        }}
      />

      <br />

      <textarea 
        placeholder="Description" 
        onChange={(e) => setDescription(e.target.value)} 
        style={{
          padding: "8px",
          margin: "5px",
          width: "200px",
          height: "60px",
          borderRadius: "5px",
          border: "1px solid #ccc"
        }}
      />

      <br />

      <button 
        style={{
          padding: "8px 15px",
          marginTop: "10px",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Add todo
      </button>
    </form>

    {todo.length > 0 ? (
      todo.map((item) => {
        return (
          <div 
            key={item.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "10px",
              margin: "10px auto",
              width: "250px",
              backgroundColor: "#fff",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
            }}
          >
            <h2 style={{ margin: "5px 0" }}>{item.id}</h2>
            <h2 style={{ margin: "5px 0", color: "#333" }}>{item.Title}</h2>
            <p style={{ color: "#666" }}>{item.Desc}</p>

            <button 
              onClick={() => deleteTodo(item.id)}
              style={{
                padding: "5px 10px",
                backgroundColor: "#ff4d4d",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              Delete
            </button>
          </div>
        );
      })
    ) : (
      <p style={{ color: "#888" }}>No todos found</p>
    )}

  </div>
</>
  )
}



export default App
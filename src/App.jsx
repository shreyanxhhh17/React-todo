import React, { useEffect, useState } from 'react'
import "./App.css"

const App = () => {
  const [todos,setTodos] = useState(()=>{
    const saved = localStorage.getItem("todos");
    return saved?JSON.parse(saved):[]
  })

  useEffect(()=>{
    localStorage.setItem("todos",JSON.stringify(todos))
  },[todos])
  const [input,setInput] = useState("")
  // console.log(input)

  // Add todo Function
  const addTodo=()=>{
    if(input.trim()==="")return;
    const newTodo = {
      id:Date.now(),
      text:input,
      completed:false
    };

    setTodos([...todos,newTodo])
    setInput("")
  }

  // Delete todo 
  function deleteTodo(id){
    const updateTodo = todos.filter((todo)=>todo.id!==id)
    setTodos(updateTodo)
  }

  // toggle todo
  function toggleTodo(id){
    const updatedTodo = todos.map((todo)=>{
      if(todo.id===id){
        return {...todo,completed:true}
      }else{
        return {...todo,completed:false}
      }
  })
    setTodos(updatedTodo)
  }

  // Total todos
  const total = todos.length;
  // completed
  const completed = todos.filter((todo)=> todo.completed).length

  // pending
  const pending = total-completed

  return (
    <div className='container'>
      <h1>Todo App</h1>

      <div className='counts'>
        <p>Total:{total}</p>
        <p>Completed:{completed}</p>
        <p>Pending:{pending}</p>
      </div>

      <div className='input-section'>
        <input type="text" 
        placeholder='Enter todo'
        value={input}
        onChange={(e)=>setInput(e.target.value)}/>

        <button onClick={addTodo} className='add-btn'>Add</button>
      </div>

      <ul className='todo-list'>
        {todos.map((todo)=>(
          <li key={todo.id} className='todo-item'>
            <span className={todo.completed?"completed":""}
            onClick={()=>toggleTodo(todo.id)}>{todo.text}</span>

            <button className='delete-btn'
            onClick={()=>deleteTodo(todo.id)}>Deleted</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
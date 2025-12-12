import { use, useEffect, useState } from 'react'
import './App.css'
import { TodoProvider , TodoContext , useTodo } from './contexts'
import TodoForm from './Components/TodoForm'
import TodoItems from './Components/TodoItems'

function App() {
  const [Todo , setTodo] = useState ([])

  const addTodo = (todos) => {
    setTodo((prev) => ([{id: Date.now(), ...todos},...prev]))
  }

  const updateTodo = (id ,todos) => {
    setTodo((prev) => prev.map((prevTodo) => prevTodo.id === id? todos : prevTodo) )
  }

  const deleteTodo = (id) => {
    setTodo((prev) => prev.filter((prevTodo) => prevTodo.id !== id))
  }

  const toggleComplete = (id) => {
    setTodo((prev) => prev.map((prevTodo) => prevTodo.id === id? {...prevTodo, completed : !prevTodo.completed} : prevTodo))
  }

  useEffect (() => {
      const Todos = JSON.parse(localStorage.getItem("Todo"))
      if(Todos && Todos.length>0 ){
        setTodo(Todos)
      }
  }, [])

  useEffect(() => {
    localStorage.setItem("Todo" , JSON.stringify(Todo))
  }, [Todo])

  return (
    <TodoProvider value={{Todo, addTodo , updateTodo , deleteTodo ,toggleComplete }}>
      <div className="bg-[#172842] min-h-screen py-8">
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
          <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
          
          <div className="mb-4">
            <TodoForm />
          </div>
          
          <div className="flex flex-wrap gap-y-3">
            {Todo.map((todo) => (
              <div key={todo.id} className='w-full'>
                <TodoItems todo={todo} />
              </div>
            ))}
          </div>

        </div>
      </div>
    </TodoProvider>
  )
}

export default App

import { useContext , createContext } from "react"

export const TodoContext = createContext({

    todos:[
        {
            id: 1,
            todo: "Todo Task",
            completed: false
        }
    ],
    addTodo: (todos) => {},
    updateTodo: (id , todos) => {},
    deleteTodo: (id) => {},
    toggleComplete: (id) => {}

})

export const useTodo = () => {
    return useContext(TodoContext)
}

export const TodoProvider = TodoContext.Provider
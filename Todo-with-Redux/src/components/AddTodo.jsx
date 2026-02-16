import { useState } from "react"
import {useDispatch} from 'react-redux'
import { addTodo } from '../features/Todo/todoSlice'
export default function AddTodo(){
    
    const [input,setInput]=useState('')

    // dispatch is responsible to get data to store with the help of reducer
    const dispatch=useDispatch()

    const addTodoHandler=(e)=>{
        e.preventDefault()
        dispatch(addTodo(input)) // it takes reducer callback from slice
        setInput('')// clearing form after adding
    }

    return(
        <form onSubmit={addTodoHandler} className="space-x-3">
            <h2 className="mb-10 text-3xl font-bold">Manage Your ToDos...</h2>
            <input
            type='text'
            className="bg-gray-800 rounded border border-gray-700
            focus:border-indigo-500 focus:ring-2 focus:ring-indigo-900
            text-base outline-none text-gray-100 py-3 px-3 leading-8
            transition-colors duration-200 ease-in-out"
            placeholder="Enter a Todo..."
            value={input}
            onChange={(e)=>setInput(e.target.value)}
            />
            <button
            type='submit'
            className="text-black bg-indigo-500 border-0 py-2
            px-6 focus:outline-none hover:bg-indigo-600 rounded
            text-lg"
            >
                Add Todo
            </button>
        </form>
    )
}
import { createSlice,nanoid/* Generates unique id*/ } from "@reduxjs/toolkit";

/*
In Redux Toolkit, a slice is a "piece" of your global application state and the logic that manages it
* A Name: To identify that part of the state (e.g., "cart" or "user").
* Initial State: The starting data for that feature (e.g., an empty list of items).
* Reducers: The functions that define how that specific data changes.
*/

const initialState={
    todos:[{id:1,text:'Hello world',completed:false}]
}

export const todoSlice=createSlice({
    name:'todo',
    initialState,
    reducers:{
        // state: represents current state of slice with current data
        // action: tells store what happend to current slice
        addTodo:(state,action )=>{
            const todo={
                id: nanoid(),
                text:action.payload // property that hold the dispatched data
            }
            if(todo.text) state.todos.push(todo) // udated the data if text is there
        },
        removeTodo:(state,action)=>{
            // payload will hold the id only
            state.todos=state.todos.filter((todos)=>(todos.id !== action.payload))
        },
        completeTodo: (state, action) => {
            // Find the specific todo in the current state array
            const todo = state.todos.find((t) => t.id === action.payload);
            if (todo) {
                // Directly flip the boolean
                todo.completed = !todo.completed;
            }
        },
        updateTodo:(state,action)=>{
            const todo=state.todos.find((t)=>t.id===action.payload.id);
            if(todo){
                todo.text=action.payload.text;
            }
        }
    }  
})

// exporting the functionlities of slices

export const {addTodo,removeTodo,updateTodo,completeTodo} = todoSlice.actions
export default todoSlice.reducer
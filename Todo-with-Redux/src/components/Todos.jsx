import React, { useState, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeTodo, completeTodo, updateTodo } from '../features/Todo/todoSlice';

function Todos() {
    const todos = useSelector(state => state.todos);
    const dispatch = useDispatch();

    // 1. Store multiple refs in an object
    const todoRefs = useRef({});
    
    // 2. Track which specific ID is being edited
    const [editingId, setEditingId] = useState(null);

    const handleEdit = (id) => {
      setEditingId(id); // Set the active ID
      // 3. Focus after a short delay to allow React to enable the input
      setTimeout(() => {
        if (todoRefs.current[id]) {
          todoRefs.current[id].focus();
        }
      }, 0);
    };

    return (
      <ul className="list-none">
        {todos.map((todo) => (
          <li key={todo.id} className="mt-4 flex justify-between bg-zinc-800 px-4 py-2 rounded">
            <label className='text-white '>
              <input
              type='checkbox'
              checked={todo.completed}
              onChange={() => dispatch(completeTodo(todo.id))}
            />completed
            </label>
      
            <div className='item-center'>
              <input 
                className={`${todo.completed ? 'line-through text-green-600 bg-black rounded-lg font-bold px-2' : 'text-white'} pr-30 mr-5 field-sizing-content`}
                value={todo.text}
                onChange={(e) => dispatch(updateTodo({ id: todo.id, text: e.target.value }))}
                // Only enable if this specific item is being edited
                disabled={editingId !== todo.id}
                // 4. Attach unique ref to each input
                ref={(el) => (todoRefs.current[todo.id] = el)}
              />
              
              {(editingId === todo.id )? (
                <button onClick={() => setEditingId(null)} disabled={todo.completed} className="text-blue-500 font-bold border-2 px-2 bg-blue-200 rounded-lg hover:bg-blue-600 hover:text-black hover:duration-800">Save</button>
              ) : (
                <button onClick={() => handleEdit(todo.id)} 
                disabled={todo.completed} 
                className={`ml-2 font-bold border-2 px-2 rounded-lg transition-all duration-700
                ${todo.completed 
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed border-gray-300' 
                : 'text-blue-500 bg-blue-200 border-blue-300 hover:bg-blue-600 hover:text-white'}`}
                >Edit</button>
              )}
              <button
              onClick={() => dispatch(removeTodo(todo.id))}
                className="ml-2 text-blue-500 font-bold border-2 px-1 bg-blue-200 rounded-lg hover:bg-blue-600 hover:duration-300"
              > ❌
              </button>
            </div>
          </li>
        ))}
      </ul>
    );
}

export default Todos;

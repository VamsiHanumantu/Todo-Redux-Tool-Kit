import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../features/todos/todoSlice';

const AddTodo = () => {
    const [input,setInput] = useState('');
    const dispatch = useDispatch();

    const addToDoHandler = (e)=>{
        e.preventDefault();
        dispatch(addTodo(input))
        setInput('')
    }
  return (
    <form onSubmit={addToDoHandler}>
        <input type="text" value={input} onChange={(e)=>setInput(e.target.value)} />
        <button type='submit'>Add Todo</button>
    </form>
  )
}

export default AddTodo
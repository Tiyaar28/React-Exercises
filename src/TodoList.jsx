import { useState } from "react";

const TodoList = () => {

    const [todos, setTodos] = useState([]);
    const [inputValue, setInputValue] = useState("")

    const handleAddTodo = () => {

        const newTodo = {

            id: crypto.randomUUID(),
            text: inputValue,
            completed: false

        }
        

        setTodos([...todos, newTodo])
    }



    return (

        <>

        <div>

            <h2>To Do List</h2>

            <input type="text" placeholder="Add new item" 
            onChange={(e)=> setInputValue(e.target.value)}
            value = {inputValue}
             
            />
            <button onClick={handleAddTodo}>Add</button>


            <ul>
                {


                    todos.map(todo => (

                        <li>{todo.text}</li>
                    )  )
                }
            </ul>


        </div>
        
        </>

    )
    


}

export default TodoList;
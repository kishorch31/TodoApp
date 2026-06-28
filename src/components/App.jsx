import { useState,useRef } from 'react';
import TodoList from './todo-list';
export default function App() {
    const [todos, setTodos] = useState([]);
    const inputRef = useRef(null);
    function handleAddTodo() {
        const inputValue = inputRef.current.value;
        setTodos(function(currentTodos) {
            return [...currentTodos, {id: Date.now(), name: inputValue, completed: false}];
        });
        inputRef.current.value = '';
    }
  function toggleTodo(id) {
    const updatedTodos = todos.map(todo => {
      if (todo.id === id) {
        return {...todo, completed: !todo.completed};

      }
      return todo;
    });
    setTodos(updatedTodos);
  }
  return (
    <div>
      <h1>Todo App</h1>
      <TodoList todos={todos} toggleTodo={toggleTodo} />
      <input type="text" placeholder='Add a todo' 
        ref={inputRef}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {      
            handleAddTodo();
          }
        }}
      />
      <button onClick={handleAddTodo}>Submit</button>
      <button >clear completed</button>
    </div>
   ) 
}
import Todo from './todo.jsx';

export default function TodoList({todos, toggleTodo}) {
    return todos.map(todo =>  <Todo key={todo.id} todo={todo} toggleTodo={toggleTodo} />
    );
}
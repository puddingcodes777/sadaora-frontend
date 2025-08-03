import { useTodos } from './TodoContext';

const TodoItems = () => {
  const { todos, dispatch } = useTodos();

  const handleToggle = (id: number) => {
    dispatch({type: 'TOGGLE', id})
  }

  return (
    <ul className="todo-list">
      {todos.map((todo,id) => (
        <li key={id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
          <span style={{textDecoration: todo.completed ? 'line-through' : 'none'}}>
            {todo.text}
          </span>
          <button 
            onClick={() => dispatch({ type: 'DELETE', id: id })}
            className="delete-btn"
          >
            Delete
          </button>
          <input type='checkbox' checked={todo.completed} onChange = {() => handleToggle(id)}/>
        </li>
      ))}
    </ul>
  );
};

export default TodoItems;
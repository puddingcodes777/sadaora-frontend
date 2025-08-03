import { TodoProvider } from './TodoContext';
import TodoList from './TodoList';
import "./App.css";

const App = () => {
  return (
    <TodoProvider>
      <div className="App">
        <h1>Todo List with Context + Reducer</h1>
        <TodoList />
      </div>
    </TodoProvider>
  );
};

export default App;

import { useReducer } from "react";
import DisplayList from "./DisplayList";
import InputList from "./InputList";

const TodoList: React.FC = () => {

  return (
    <div>
      <InputList />
      <DisplayList />
    </div>
  );
};

export default TodoList;

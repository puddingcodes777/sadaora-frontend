import React, { useReducer } from "react";
import "./App.css";

type State = { count: number };

type Action = { type: "increment" } | { type: "decrement" };

const initialState: State = { count: 0 };

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
  }
};

const Example: React.FC = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <div className="App">
      {/* <TodoList/> */}
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: "increment" })}>++</button>
      <button onClick={() => dispatch({ type: "decrement" })}>++</button>
    </div>
  );
}

export default Example;

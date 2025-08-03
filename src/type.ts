export interface TodoItem {
  text: string;
  completed: boolean;
}

export type TodoAction =
  | { type: "ADD"; text: string }
  | { type: "TOGGLE"; id: number }
  | { type: "DELETE"; id: number };
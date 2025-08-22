import React, { useReducer, useRef } from 'react';
import { todoReducer, initialState } from './reducer/TodoReducer';
import TodoItem from './components/TodoItem';
import './App.css'

function App() {
  const [state, dispatch] = useReducer(todoReducer, initialState);
  const inputRef = useRef();

  const handleAdd = () => {
    const text = inputRef.current.value.trim();
    if (text) {
      dispatch({ type: 'ADD_TODO', payload: text });
      inputRef.current.value = '';
    }
  };

  const filteredTodos = state.todos.filter(todo => {
    if (state.filter === 'COMPLETED') return todo.completed;
    if (state.filter === 'INCOMPLETE') return !todo.completed;
    return true;
  });

  return (
    <div className="container">
      <h1>📝 Todo List</h1>
      <div className="input-group">
        <input ref={inputRef} placeholder="Add a new todo..." />
        <button onClick={handleAdd}>Add</button>
      </div>

      <div className="filters">
        <button onClick={() => dispatch({ type: 'SET_FILTER', payload: 'ALL' })}>All</button>
        <button onClick={() => dispatch({ type: 'SET_FILTER', payload: 'COMPLETED' })}>Completed</button>
        <button onClick={() => dispatch({ type: 'SET_FILTER', payload: 'INCOMPLETE' })}>Incomplete</button>
      </div>

      <ul className="todo-list">
        {filteredTodos.map(todo => (
          <TodoItem key={todo.id} todo={todo} dispatch={dispatch} />
        ))}
      </ul>
    </div>
  );
}

export default App;

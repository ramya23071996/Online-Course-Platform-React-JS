import React, { useState, useReducer, useCallback, useMemo } from "react";

export default function HooksInDepthLesson() {
  const [count, setCount] = useState(0);

  const reducer = (state, action) => {
    switch (action.type) {
      case "increment": return state + 1;
      case "decrement": return state - 1;
      default: return state;
    }
  };
  const [state, dispatch] = useReducer(reducer, 0);

  const memoizedValue = useMemo(() => count * 2, [count]);

  const handleClick = useCallback(() => setCount(c => c + 1), []);

  return (
    <div>
      <h2>Hooks in Depth</h2>
      <p>useState count: {count}</p>
      <button onClick={handleClick}>Increment Count</button>
      <p>useReducer state: {state}</p>
      <button onClick={() => dispatch({ type: "increment" })}>Reducer +</button>
      <button onClick={() => dispatch({ type: "decrement" })}>Reducer -</button>
      <p>useMemo double: {memoizedValue}</p>
    </div>
  );
}

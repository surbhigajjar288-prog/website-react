import React, { useState } from 'react';

const State = () => {
  const [count, setCount] = useState(0);

  const add = () => {
    setCount(count + 1);
  };

  const minus = () => {
    setCount(count - 1);
  };

  return (
    <div>
      <h3>State method
      </h3>
      <h2>Count: {count}</h2>
      <button onClick={add}>Increment</button>
      <button onClick={minus}>Decrement</button>
    </div>
  );
};

export default State;

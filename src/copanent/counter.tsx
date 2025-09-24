import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(1);

  return (
    <div className="flex items-center justify-center">
      <button onClick={() => count < 20 && setCount(count+1)}>+</button>
      <input
        type="number"
        className="mx-2  border border-gray-500 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-200"
        onChange={(e) => setCount(+e.target.value)}
        value={count}
      />
      <button onClick={() => count > 1 && setCount(count - 1)} className="">-</button>
    </div>
  );
};

export default Counter;

import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <section className="card section-card">
      <div className="section-header">
        <h2>Counter Application</h2>
        <p className="section-subtitle">Track and update the count with friendly controls.</p>
      </div>

      <div className="count-display">
        <span>Current Count</span>
        <strong>{count}</strong>
      </div>

      <div className="button-group">
        <button className="primary-btn" onClick={increment}>
          Increment
        </button>
        <button className="secondary-btn" onClick={decrement} disabled={count === 0}>
          Decrement
        </button>
        <button className="tertiary-btn" onClick={reset}>
          Reset
        </button>
      </div>
    </section>
  );
}

export default Counter;
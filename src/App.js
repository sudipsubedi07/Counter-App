import React, { useState } from 'react';
import './App.css';

function App() {
  // using useState hook to manage counter value
  const [count, setCount] = useState(0);

  // function to increase count
  const handleIncrement = () => {
    setCount(count + 1);
  };

  // function to decrease count
  // making sure it doesn't go below 0
  const handleDecrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  // reset count back to 0
  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="App">
      <div className="counter-container">
        <h1>Counter App</h1>
        
        <div className="count-display">
          <h2>{count}</h2>
        </div>

        <div className="button-group">
          <button className="btn btn-increment" onClick={handleIncrement}>
            Increment
          </button>
          <button className="btn btn-decrement" onClick={handleDecrement}>
            Decrement
          </button>
          <button className="btn btn-reset" onClick={handleReset}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;

import React, { useEffect, useState } from "react";
import { Button } from "react-bootstrap";
rb

function Counter() {
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
        setCounter(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  function reset() {
    setCounter(0);
  }
  return (
    <>
      <div className="container border border-2 rounded p-5" style={{ marginTop: "200px" }}>
        <div className="text-center">
          <h1 className="text-danger">Counter Application</h1>
          <h1 className="fw-bolder">{counter}</h1>
        </div>
        <div className="text-center p-4">
          <Button variant="danger" className="m-2" onClick={reset}>
            Reset
          </Button>

        </div>
      </div>
    </>
  );
}

export default Counter;

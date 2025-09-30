import { useState } from "react";

export const useCounter = (initialValue: number = 0) => {
  const [counter, setCounter] = useState(initialValue);

  const handleSubtract = () => setCounter(counter - 1);
  const handleReset = () => setCounter(initialValue);
  const handleAdd = () => setCounter((prevState) => prevState + 1);
  return {
    // Values
    counter,

    // Methods or actions
    handleSubtract,
    handleReset,
    handleAdd,
  };
};

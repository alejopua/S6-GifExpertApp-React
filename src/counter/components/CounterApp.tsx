import { useCounter } from "../hooks/useCounter";

export const CounterApp = () => {
  const { counter, handleAdd, handleReset, handleSubtract } = useCounter();

  return (
    <>
      <section
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          gap: "2px",
        }}
      >
        <h1>Counter: {counter}</h1>
        <div style={{ display: "flex", gap: "10px" }}>
          <button onClick={handleSubtract}>-1</button>
          <button onClick={handleReset}>Reset</button>
          <button onClick={handleAdd}>+1</button>
        </div>
      </section>
    </>
  );
};

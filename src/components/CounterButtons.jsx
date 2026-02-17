import { useContext } from "react";
import { CounterContext } from "../CounterContext";

export default function CounterButtons() {
  const { increment, decrement } = useContext(CounterContext);

  return (
    <>
      <button onClick={decrement}>−</button>
      <button onClick={increment}>+</button>
    </>
  );
}

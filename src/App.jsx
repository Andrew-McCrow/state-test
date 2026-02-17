import { useState } from "react";
import { CounterContext } from "./CounterContext";
import CounterDisplay from "./components/CounterDisplay";
import CounterButtons from "./components/CounterButtons";

export default function App() {
  const [count, setCount] = useState(0);

  const increment = () => setCount((c) => c + 1);
  const decrement = () => setCount((c) => c - 1);

  return (
    <CounterContext.Provider value={{ count, increment, decrement }}>
      <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
        <h1>React Context Counter</h1>
        <CounterDisplay />
        <CounterButtons />
      </div>
    </CounterContext.Provider>
  );
}

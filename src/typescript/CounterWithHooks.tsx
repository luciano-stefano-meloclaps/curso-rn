import { useCounter } from "./Counter";

export const CounterWithHooks = () => {
  const { count, increaseBy } = useCounter({ initValue: 0 });

  return (
    <div>
      <h3>Counter: {count}</h3>
      <button onClick={() => increaseBy(1)}>+1</button>
      <button onClick={() => increaseBy(-1)}>-1</button>
    </div>
  );
};

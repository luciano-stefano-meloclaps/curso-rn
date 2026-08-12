import { useState } from "react";

interface CounterProps {
  initValue?: number;
}

export const useCounter = ({ initValue = 0 }: CounterProps = {}) => {
  const [count, setCount] = useState<number>(initValue);

  const increaseBy = (value: number) => {
    setCount((prev) => {
      const newValue = prev + value;
      return newValue < 0 ? prev : newValue;
    });
  };

  const decrementBy = (value: number) => {
    setCount((prev) => prev - value);
  };

  return { count, increaseBy, decrementBy };
};

export const Counter = ({ initValue = 0 }: CounterProps) => {
  const { count, increaseBy, decrementBy } = useCounter({ initValue });

  return (
    <div>
      <h3>COntador: {count}</h3>
      <div>
        <button onClick={() => increaseBy(1)}>+1</button>
        <button onClick={() => increaseBy(-1)}>-1</button>
        <button onClick={() => decrementBy(1)}>-1</button>
      </div>
    </div>
  );
};

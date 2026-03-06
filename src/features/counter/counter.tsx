import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { increment, decrement, reset} from "./counterSlice";
import { selectCount } from "./counterSelectors";

export function Counter() {
  const dispatch = useAppDispatch();
  const count = useAppSelector(selectCount);

  return (
    <div>
      <h2>Count: {count}</h2>

      <button onClick={() => dispatch(increment())}>
        Increment
      </button>

      <button onClick={() => dispatch(decrement())}>
        Decrement
      </button>
       <button onClick={() => dispatch(reset())}>
        Reset
      </button>
    </div>
  );
}
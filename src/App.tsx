import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "./store";
import { increment, decrement,reset } from "./features/counterSlice";

function App() {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div style={{textAlign:'center',marginTop:'100px',fontFamily:'Arial'}}>
      <h1>Redux Toolkit + TypeScript</h1>
      <h2>{count}</h2>

      <button onClick={() => dispatch(increment())}>
        Increment
      </button>

      <button onClick={() => dispatch(decrement())} style={{marginLeft:10}}>
        Decrement
      </button>
       <button onClick={() => dispatch(reset())} style={{marginLeft:10}}>
        Reset
      </button>
    </div>
  );
}

export default App;
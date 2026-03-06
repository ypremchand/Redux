import { Counter } from "./features/counter/counter";
import { Login } from "./features/auth/login";

function App() {
  return (
    <div>
      <h1>Redux Toolkit App</h1>
      <Login />
      <Counter />
    </div>
  );
}

export default App;
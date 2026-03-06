import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { login, logout } from "./authSlice";
import { selectUser, selectIsAuthenticated } from "./authSelectors";

export function Login() {
  const dispatch = useAppDispatch();

  const user = useAppSelector(selectUser);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  return (
    <div>
      <p>User: {user}</p>
      <p>Logged In: {isAuthenticated ? "Yes" : "No"}</p>

      {!isAuthenticated ? (
        <button onClick={() => dispatch(login("Premchand"))}>
          Login
        </button>
      ) : (
        <button onClick={() => dispatch(logout())}>
          Logout
        </button>
      )}
    </div>
  );
}
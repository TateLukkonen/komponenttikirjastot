import { useReducer, useContext, createContext } from "react";

const initialState = {
  username: "",
  password: "",
  user: "",
  isLoggedin: false,
};

function authReducer(state, action) {
  switch (action.type) {
    case "SET_USER":
      return { ...state, username: action.value };
    case "SET_PASS":
      return { ...state, password: action.value };
    case "LOGIN_SUCCESS":
      return {
        ...state,
        user: action.user,
        isLoggedin: true,
        password: "",
      };
    case "LOGOUT":
      return initialState;
    default:
      return state;
  }
}

const AuthContext = createContext();

function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  const login = async () => {
    try {
      const response = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          username: state.username,
          password: state.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      dispatch({
        type: "LOGIN_SUCCESS",
        user: data.user,
      });
    } catch (error) {
      console.error("Login error:", error);
      alert("Could not connect to server");
    }
  };

  const logout = async () => {
    try {
      const response = await fetch("http://localhost:3000/logout", {
        method: "POST",
        credentials: "include",
      });

      if (response.ok) {
        dispatch({ type: "LOGOUT" });
      }
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <AuthContext.Provider value={{ state, dispatch, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export { AuthContext };
export default AuthProvider;
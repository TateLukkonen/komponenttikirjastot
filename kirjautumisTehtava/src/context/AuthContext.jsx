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
    case "LOGIN":
      return {
        ...state,
        user: {
          name: state.usernamename,
          password: state.password,
        },
        isLoggedin: true,
      };
    case "LOGOUT":
      return initialState;
  }
}

const AuthContext = createContext()

function AuthProvider({ children }) {
    const [state, dispatch] = useReducer(authReducer, initialState);

    return (
        <AuthContext.Provider value={{ state, dispatch }}>{children}</AuthContext.Provider>
    )
}

export { AuthContext };
export default AuthProvider;
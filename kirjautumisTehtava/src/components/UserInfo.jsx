import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function UserInfo() {
    const { state, logout } = useContext(AuthContext);

    return (
      <>
        <h3>Tervetuloa, {state.user.username}!</h3>
        <button onClick={logout}>Logout</button>
      </>
    );
}

export default UserInfo
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function UserInfo() {
    const { state, dispatch } = useContext(AuthContext);

    return (
        <>
            <h3>Tervetuloa, {state.username}!</h3>
            <button onClick={() => dispatch({type: 'LOGOUT'})}>Logout</button>
        </>
    )
}

export default UserInfo
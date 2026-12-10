import { AuthContext } from "../context/AuthContext";
import { useContext } from "react";

function PageActions() {
    const {state, dispatch} = useContext(AuthContext);

    return (
        <>
            <>
                <div className="loggedOut">
                    <input value={state.username} placeholder="Username" onChange={(e) => dispatch({type:'SET_USER', value: e.target.value})}></input>
                    <input value={state.password} placeholder="Password" onChange={(e) => dispatch({type: 'SET_PASS', value: e.target.value})}></input>
                    <button onClick={() => dispatch({type: 'LOGIN'})}>Login</button>
                </div>
            </>
        </>
    )
}

export default PageActions;
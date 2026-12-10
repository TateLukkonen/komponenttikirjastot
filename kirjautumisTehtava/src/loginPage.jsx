import { useReducer } from "react";

const initialState = {
    username: '',
    password: '',
    user: '',
    isLoggedin: false
}

function reducer(state, action) {
    switch (action.type) {
        case 'SET_USER':
            return { ...state, username: action.value }
        case 'SET_PASS':
            return { ...state, password: action.value }
        case 'LOGIN':
            return {
                ...state, user: {
                    name: state.name,
                    password: state.password,
                    isLoggedin: true
                }
            }
        case 'LOGOUT':
            return initialState
    }
}

function PageActions() {
    const [state, dispatch] = useReducer(reducer, initialState);

    return (
        <>
            {state.user.isLoggedin
                ?
                <>
                    <div className="loggedIn">
                        <p>{state.user.username}</p>
                        <p>{state.user.password}</p>
                        <button onClick={() => dispatch({type: 'LOGOUT'})}>Logout</button>
                    </div>
                </>
                : 
                <>
                    <div className="loggedOut">
                        <input value={state.username} placeholder="Username" onChange={(e) => dispatch({type:'SET_USER', value: e.target.value})}></input>
                        <input value={state.password} placeholder="Password" onChange={(e) => dispatch({type: 'SET_PASS', value: e.target.value})}></input>
                        <button onClick={() => dispatch({type: 'LOGIN'})}>Login</button>
                    </div>
                </>
            }
        </>
    )
}

export default PageActions
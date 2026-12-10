import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Header() {
    const { state } = useContext(AuthContext);
    if (state.isLoggedin) {
        return (
            <>
                <h1>Kirjautumistehtävä</h1>
                <h3>Kirjautunut käyttäjä: {state.username}</h3>
            </>
        )
    }

    return (
        <>
            <h1>Kirjautumistehtävä</h1>
        </>
    )
}

export default Header;
import { useContext } from "react";
import AuthProvider, { AuthContext } from "./context/AuthContext";
import Header from "./components/Header";
import UserInfo from "./components/UserInfo";
import PageActions from "./components/LoginForm";

function AppContent() {
  const { state } = useContext(AuthContext);

  if (!state.isLoggedin) {
    return (
      <>
        <Header></Header>
        <PageActions></PageActions>
      </>
    );
  }

  return (
    <>
      <Header></Header>
      <UserInfo></UserInfo>
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent></AppContent>
    </AuthProvider>
  );
}

export default App;

import { useState, useEffect } from "react";
import Login from "./components/Login";
import { getSession, clearSession } from "./shared/api/auth";
import Button from "./shared/components/Button";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [checkedSession, setCheckedSession] = useState(false);

  useEffect(() => {
    const session = getSession();
    if (session) setUser(session.user);
    setCheckedSession(true);
  }, []);

  function handleLogout() {
    clearSession();
    setUser(null);
  }

  if (!checkedSession) return null;

  if (!user) {
    return <Login onLoginSuccess={(u) => setUser(u)} />;
  }

  return (
    <div className="app-authenticated">
      <header>
        <h1>Welcome, {user.username}</h1>
        <Button variant="primary" onClick={handleLogout}>
          Log out
        </Button>
      </header>
    </div>
  );
}

export default App;
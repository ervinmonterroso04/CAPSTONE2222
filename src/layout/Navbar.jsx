import { NavLink, useNavigate } from "react-router";

import { useAuth } from "../auth/AuthContext";

export default function Navbar() {
  const { token, user, logout } = useAuth();
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header id="navbar">
      <NavLink id="brand" to="/">
        Forkful
      </NavLink>
      <nav>
        {token ? (
          <>
            <NavLink to="/recipes/new">+ New recipe</NavLink>
            {user && <NavLink to={`/users/${user.id}`}>@{user.username}</NavLink>}
            <button onClick={onLogout}>Log out</button>
          </>
        ) : (
          <>
            <NavLink to="/login">Log in</NavLink>
            <NavLink to="/register">Sign up</NavLink>
          </>
        )}
      </nav>
    </header>
  );
}

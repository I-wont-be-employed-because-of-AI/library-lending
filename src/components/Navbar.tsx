import { NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import Button from './Button';

export default function Navbar() {
  const navigate = useNavigate();
  const isLoggedIn = useAuthStore((state) => state.isTokenValid());
  const username = useAuthStore((state) => state.user?.username);
  const logoutUser = useAuthStore((state) => state.logoutUser);

  const handleLogout = () => {
    logoutUser(); 
    navigate('/', { replace: true }); 
  };

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <NavLink to="/" className="brand">
          Library Lending
        </NavLink>
        <ul className="nav-links">
          <li>
            <NavLink to="/" end>Home</NavLink>
          </li>
          <li>
            <NavLink to="/books" end>Books</NavLink>
          </li>
          {isLoggedIn && (
            <li>
              <NavLink to="/books/new">Add book</NavLink>
            </li>
          )}
          <li>
            {isLoggedIn ? (
              <Button variant="secondary" onClick={handleLogout}>
                Log out ({username})
              </Button>
            ) : (
              <NavLink to="/login">Log in</NavLink>
            )}
          </li>
        </ul>
      </nav>
    </header>
  );
}
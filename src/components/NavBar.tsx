
import { Link, useLocation, useNavigate } from 'react-router-dom';

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const token = localStorage.getItem('token');

  function logout() {
    localStorage.removeItem('token');
    navigate('/login', { replace: true });
  }

  return (
    <nav>
      <Link to="/">
        <h2>BlogSpace</h2>
      </Link>

      <div>
        <Link to="/">Home</Link>

        {token ? (
          <>
            <Link to="/posts/new">New Post</Link>

            <button onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;

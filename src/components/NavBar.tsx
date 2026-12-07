import { Link, useNavigate, useLocation } from 'react-router-dom';
import { LogOut } from '../pages/Logout';
function Navbar() {
  const navigate = useNavigate();

  useLocation();

  const token = localStorage.getItem('token');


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

            <button onClick={LogOut}>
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
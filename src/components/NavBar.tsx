import { Link, useLocation, useNavigate } from 'react-router-dom';

function Navbar() {
  useLocation(); // makes the navbar re-render when the page changes
  const navigate = useNavigate();

  const token = localStorage.getItem('token');

  function logout() {
    localStorage.removeItem('token');
    navigate('/login', { replace: true });
  }

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          <h2>BlogSpace</h2>
        </Link>
          <div className="nav-links">
  <Link to="/">Home</Link>

  {token ? (
    <>
      <Link to="/posts/new" className="btn btn-primary">
        New Post
      </Link>

      <button className="btn btn-outline" onClick={logout}>
        Logout
      </button>
    </>
  ) : (
    <>
      <Link to="/login" className="btn btn-primary">
        Login
      </Link>

      <Link to="/register">Register</Link>
    </>
  )}
</div>
      </div>
    </nav>
  );
}

export default Navbar;
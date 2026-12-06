import { Link } from 'react-router-dom';
export function Navbar() {
  return (
    <nav>
      <div>
        <Link to="/" style={{ textDecoration: 'none' }}>
          <h2>BlogSpace</h2>
        </Link>
      </div>

      <div>
        <Link to="/">Home</Link>
        {' | '}
        <Link to="/posts/new">Create Post</Link>
        {' | '}
        <Link to="/login">Login</Link>
      </div>
    </nav>
  );
}

export default Navbar;
import { useNavigate } from 'react-router-dom';

export function LogOut() {
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem('token');
    navigate('/login', { replace: true });
  }

  return (
    <button type="button" className="btn btn-outline" onClick={logout}>
      Log Out
    </button>
  );
}
import { useNavigate } from "react-router-dom";

export function LogOut() {
    const navigate = useNavigate();

    function logout() {
        localStorage.removeItem("token");
        navigate("/login", { replace: true });
    }

    return (
        <button onClick={logout}>
            Log Out
        </button>
    );
}
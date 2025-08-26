// src/components/Header.jsx
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';


const Header = () => {

    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <header style={{ padding: '1rem', background: '#333', color: '#fff', display: 'flex', justifyContent: 'space-between' }}>
            <h2 >My App</h2>
            <button onClick={handleLogout} style={{ background: '#fff', color: '#333', border: 'none', padding: '0.5rem 1rem', cursor: 'pointer' }}>
                Logout
            </button>
        </header>
    );
};

export default Header;

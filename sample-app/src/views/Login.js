import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = () => {
        login(); // sets isAuthenticated to true
        navigate('/'); // redirect after login
    };

    return (
        <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignContent: 'center',
            height: '200px',
            border: '1px solid black',
        }}>
            <h2 style={{
                // width: '50px',
                height: '50px',
                margin: '5px',
                backgroundColor: 'lightgoldenrodyellow',
            }} >Login Page</h2>
            <button style={{
                width: '50px',
                height: '50px',
                margin: '5px',
                backgroundColor: 'lightblue',
            }} onClick={handleLogin}>Login</button>
        </div>
    );
};

export default Login;

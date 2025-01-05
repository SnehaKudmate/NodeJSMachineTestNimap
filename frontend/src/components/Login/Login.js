import React, { use, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css'

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState(''); 
    const navigate = useNavigate();


    const handleLoginSubmit = async (e) => {
        e.preventDefault();

        const requestBody = {
            email,
            password
        };

        try {
            const response = await fetch('http://localhost:8000/api/v1/users/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(requestBody),
            });

            const result = await response.json();

            localStorage.setItem("token", result.results.token)
            if (response.ok) {
                setEmail('');
                setPassword('')
                alert('Login successful!');
                navigate('/home')

            } else {
                alert(result.message || 'Invalid credentials!');
            }
        } catch (error) {
            console.error('Error during login:', error);
            alert('Something went wrong!');
        }
    };

    return (
        <form onSubmit={handleLoginSubmit} className="form">
            Login
            <div className="form-group">
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
            </div>
            <div className="form-group">
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
            </div>
            <button type="submit" className="submit-btn">Login</button>
        </form>
    );
};

export default Login;

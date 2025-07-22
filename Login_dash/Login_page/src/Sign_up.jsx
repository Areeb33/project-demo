import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Sign_up = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleSignUp = (e) => {
        e.preventDefault();
        const existingUsers = JSON.parse(localStorage.getItem('users'));
        const newUser = [{ email, password }];

        const updatedUsers = [...existingUsers, newUser];
        localStorage.setItem('users', JSON.stringify(updatedUsers));

        setMessage('Signup successful! Redirecting to login...');
        setTimeout(() => navigate('/'), 2500);
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '50px' }}>
            <form onSubmit={handleSignUp}>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />  
                <button type="submit">Sign Up</button>
                <p style={{ color: 'green' }}>{message}</p>
            </form>
        </div>
    );
};

export default Sign_up;

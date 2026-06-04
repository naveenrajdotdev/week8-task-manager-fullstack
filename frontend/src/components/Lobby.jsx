import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Lobby = ({ setAuthStatus }) => {
    const [users, setUsers] = useState([]);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loginEmail, setLoginEmail] = useState('');
    const [loginPassword, setLoginPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [loginMode, setLoginMode] = useState(false);

    const API_URL = 'http://localhost:5000/api';

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const res = await axios.get(`${API_URL}/auth/users`);
            setUsers(res.data);
        } catch (err) {
            console.error('Error fetching users:', err);
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const res = await axios.post(`${API_URL}/auth/register`, { email, password });
            setEmail('');
            setPassword('');
            fetchUsers(); // Refresh the list
            alert('Registration successful! You can now log in.');
        } catch (err) {
            setError(err.response?.data?.msg || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const res = await axios.post(`${API_URL}/auth/login`, { email: loginEmail, password: loginPassword });
            setAuthStatus({
                isAuthenticated: true,
                user: { id: res.data.userId, email: res.data.email }
            });
        } catch (err) {
            setError(err.response?.data?.msg || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    const selectUserForLogin = (userEmail) => {
        setLoginEmail(userEmail);
        setLoginMode(true);
        setLoginPassword('');
        setError('');
    };

    return (
        <div className="lobby-container">
            <div className="card register-card">
                <h2>Register New Account</h2>
                <form onSubmit={handleRegister}>
                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="btn primary-btn" disabled={loading}>
                        {loading ? 'Registering...' : 'Register'}
                    </button>
                </form>
                {error && !loginMode && <p className="error-text">{error}</p>}
            </div>

            <div className="card users-card">
                <h2>Registered Users</h2>
                {users.length === 0 ? (
                    <p>No users registered yet. Be the first!</p>
                ) : (
                    <ul className="user-list">
                        {users.map(user => (
                            <li key={user._id} className="user-list-item">
                                <div className="user-info">
                                    <div className="avatar">{user.email.charAt(0).toUpperCase()}</div>
                                    <span className="username">{user.email.split('@')[0]}</span>
                                </div>
                                <button
                                    className="btn outline-btn"
                                    onClick={() => selectUserForLogin(user.email)}
                                >
                                    Login
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            {loginMode && (
                <div className="modal-overlay" onClick={() => setLoginMode(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <h2>Login as {loginEmail.split('@')[0]}</h2>
                        <form onSubmit={handleLogin}>
                            <div className="form-group">
                                <label>Password</label>
                                <input
                                    type="password"
                                    value={loginPassword}
                                    onChange={(e) => setLoginPassword(e.target.value)}
                                    required
                                    autoFocus
                                />
                            </div>
                            <div className="modal-actions">
                                <button type="button" className="btn text-btn" onClick={() => setLoginMode(false)}>Cancel</button>
                                <button type="submit" className="btn primary-btn" disabled={loading}>
                                    {loading ? 'Logging in...' : 'Login'}
                                </button>
                            </div>
                        </form>
                        {error && loginMode && <p className="error-text">{error}</p>}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Lobby;

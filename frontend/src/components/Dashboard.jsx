import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TaskItem from './TaskItem';

const Dashboard = ({ user, setAuthStatus }) => {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const API_URL = 'http://localhost:5000/api';

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`${API_URL}/tasks?userId=${user.id}`);
            setTasks(res.data);
        } catch (err) {
            console.error('Error fetching tasks:', err);
            setError('Failed to fetch tasks');
        } finally {
            setLoading(false);
        }
    };

    const handleCreateTask = async (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        try {
            const res = await axios.post(`${API_URL}/tasks`, {
                userId: user.id,
                title,
                description,
                status: 'pending'
            });
            setTasks([res.data, ...tasks]);
            setTitle('');
            setDescription('');
        } catch (err) {
            console.error('Error creating task:', err);
            setError('Failed to create task');
        }
    };

    const handleUpdateTask = async (id, updatedFields) => {
        try {
            const res = await axios.put(`${API_URL}/tasks/${id}`, updatedFields);
            setTasks(tasks.map(task => task._id === id ? res.data : task));
        } catch (err) {
            console.error('Error updating task:', err);
        }
    };

    const handleDeleteTask = async (id) => {
        try {
            await axios.delete(`${API_URL}/tasks/${id}`);
            setTasks(tasks.filter(task => task._id !== id));
        } catch (err) {
            console.error('Error deleting task:', err);
        }
    };

    const handleLogout = () => {
        setAuthStatus({ isAuthenticated: false, user: null });
    };

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <div className="user-profile">
                    <div className="avatar header-avatar">{user.email.charAt(0).toUpperCase()}</div>
                    <h1>Welcome, <span className="highlight">{user.email.split('@')[0]}</span></h1>
                </div>
                <button className="btn outline-btn logout-btn" onClick={handleLogout}>
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                        <polyline points="16 17 21 12 16 7"></polyline>
                        <line x1="21" y1="12" x2="9" y2="12"></line>
                    </svg>
                    Logout
                </button>
            </header>

            <div className="dashboard-content">
                <aside className="task-form-container card">
                    <h2>Create New Task</h2>
                    <form onSubmit={handleCreateTask}>
                        <div className="form-group">
                            <label>Title</label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                                placeholder="What needs to be done?"
                            />
                        </div>
                        <div className="form-group">
                            <label>Description (optional)</label>
                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Add some details..."
                                rows="3"
                            />
                        </div>
                        <button type="submit" className="btn primary-btn full-width">Add Task</button>
                    </form>
                    {error && <p className="error-text">{error}</p>}
                </aside>

                <main className="task-list-container">
                    <div className="task-list-header">
                        <h2>Your Tasks</h2>
                        <div className="task-stats">
                            <span className="badge">{tasks.length} total</span>
                            <span className="badge success">{tasks.filter(t => t.status === 'completed').length} completed</span>
                        </div>
                    </div>

                    {loading ? (
                        <div className="loader-container"><div className="loader"></div></div>
                    ) : tasks.length === 0 ? (
                        <div className="empty-state">
                            <div className="empty-icon">📝</div>
                            <h3>No tasks found</h3>
                            <p>Create your first task using the form!</p>
                        </div>
                    ) : (
                        <div className="task-list">
                            {tasks.map(task => (
                                <TaskItem
                                    key={task._id}
                                    task={task}
                                    onUpdate={handleUpdateTask}
                                    onDelete={handleDeleteTask}
                                />
                            ))}
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default Dashboard;

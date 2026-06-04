import React, { useState } from 'react';

const TaskItem = ({ task, onUpdate, onDelete }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(task.title);
    const [editDesc, setEditDesc] = useState(task.description || '');

    const handleStatusToggle = () => {
        const newStatus = task.status === 'completed' ? 'pending' : 'completed';
        onUpdate(task._id, { status: newStatus });
    };

    const handleSave = () => {
        onUpdate(task._id, { title: editTitle, description: editDesc });
        setIsEditing(false);
    };

    const isCompleted = task.status === 'completed';

    return (
        <div className={`task-card ${isCompleted ? 'completed-card' : ''}`}>
            <div className="task-header">
                <label className="checkbox-container">
                    <input
                        type="checkbox"
                        checked={isCompleted}
                        onChange={handleStatusToggle}
                    />
                    <span className="checkmark"></span>
                </label>

                {isEditing ? (
                    <div className="edit-mode-inputs">
                        <input
                            type="text"
                            value={editTitle}
                            onChange={(e) => setEditTitle(e.target.value)}
                            className="edit-title-input"
                            autoFocus
                        />
                    </div>
                ) : (
                    <h3 className={`task-title ${isCompleted ? 'strike-through' : ''}`}>
                        {task.title}
                    </h3>
                )}

                <div className="task-actions">
                    {isEditing ? (
                        <button className="icon-btn save-btn" onClick={handleSave} title="Save">
                            <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        </button>
                    ) : (
                        <button className="icon-btn edit-btn" onClick={() => setIsEditing(true)} title="Edit">
                            <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                        </button>
                    )}
                    <button className="icon-btn delete-btn" onClick={() => onDelete(task._id)} title="Delete">
                        <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                    </button>
                </div>
            </div>

            {isEditing ? (
                <textarea
                    value={editDesc}
                    onChange={(e) => setEditDesc(e.target.value)}
                    className="edit-desc-input"
                />
            ) : (
                task.description && <p className="task-desc">{task.description}</p>
            )}

            <div className="task-footer">
                <span className={`status-badge ${task.status}`}>
                    {task.status.replace('-', ' ')}
                </span>
                <span className="task-date">
                    {new Date(task.date).toLocaleDateString()}
                </span>
            </div>
        </div>
    );
};

export default TaskItem;

import React, { useState } from 'react';
import Lobby from './components/Lobby';
import Dashboard from './components/Dashboard';
import './index.css';

function App() {
  const [authStatus, setAuthStatus] = useState({
    isAuthenticated: false,
    user: null
  });

  return (
    <div className="app-container">
      {!authStatus.isAuthenticated ? (
        <Lobby setAuthStatus={setAuthStatus} />
      ) : (
        <Dashboard user={authStatus.user} setAuthStatus={setAuthStatus} />
      )}
    </div>
  );
}

export default App;

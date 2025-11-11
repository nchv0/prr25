import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = process.env.REACT_APP_API_URL;

function App() {
  const [backendData, setBackendData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get(`${API_URL}/api/data`);
      setBackendData(response.data);
    } catch (err) {
      setError('Failed to fetch data from backend');
      console.error('Error fetching data:', err);
    }
    setLoading(false);
  };

  const checkHealth = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/health`);
      console.log('Backend health:', response.data);
      alert('Backend is healthy!');
    } catch (err) {
      console.error('Health check failed:', err);
      alert('Backend health check failed!');
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>My Fullstack App</h1>
        <p>Environment: {process.env.REACT_APP_ENV}</p>
        <p>API URL: {API_URL}</p>
        
        <div className="buttons">
          <button onClick={fetchData} disabled={loading}>
            {loading ? 'Loading...' : 'Fetch Data'}
          </button>
          <button onClick={checkHealth}>
            Check Backend Health
          </button>
        </div>

        {error && <div className="error">{error}</div>}
        
        {backendData && (
          <div className="data">
            <h2>Data from Backend:</h2>
            <pre>{JSON.stringify(backendData, null, 2)}</pre>
          </div>
        )}
      </header>
    </div>
  );
}

export default App;
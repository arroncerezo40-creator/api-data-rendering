import { useState, useEffect } from 'react';
import DataList from './components/DataList';
import Loader from './components/Loader';

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      
      const users = await response.json();
      setData(users);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <h1>API Data Rendering Lab</h1>
      <p>Fetching Users from JSONPlaceholder API</p>

      {loading && <Loader />}
      
      {error && (
        <div className="error-message">
          ❌ Error: {error}
          <button onClick={fetchData}>Try Again</button>
        </div>
      )}

      {!loading && !error && <DataList users={data} />}
    </div>
  );
}

export default App;
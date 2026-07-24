import { useState, useEffect } from 'react';
import { getAllStarships } from './services/sw-api';
import StarshipCard from './components/StarshipCard';

export default function App() {
  const [starships, setStarships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadStarships() {
      try {
        const data = await getAllStarships();
        setStarships(data.results);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadStarships();
  }, []);

  return (
    <>
      <header className="App-header">
        <h1>STAR WARS STARSHIPS</h1>
      </header>

      <main className="App-main">
        {loading && <p className="status">Loading starships...</p>}
        {error && <p className="status">Error: {error}</p>}

        {starships.map((starship) => (
          <StarshipCard key={starship.url} starship={starship} />
        ))}
      </main>
    </>
  );
}
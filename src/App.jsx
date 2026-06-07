import { useEffect, useState } from 'react';
import PodcastGrid from './components/PodcastGrid.jsx';

const API_URL = 'https://podcast-api.netlify.app/';

/**
 * Main application component. Fetches podcast previews and controls loading,
 * error, empty, and success states.
 * @returns {JSX.Element} Podcast landing page application.
 */
export default function App() {
  const [podcasts, setPodcasts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    /**
     * Fetches podcast preview data from the external API.
     * @returns {Promise<void>}
     */
    async function fetchPodcasts() {
      try {
        const response = await fetch(API_URL, { signal: controller.signal });

        if (!response.ok) {
          throw new Error('Unable to fetch podcasts. Please try again later.');
        }

        const data = await response.json();
        setPodcasts(Array.isArray(data) ? data : []);
      } catch (fetchError) {
        if (fetchError.name !== 'AbortError') {
          setError(fetchError.message || 'Something went wrong while loading podcasts.');
        }
      } finally {
        setIsLoading(false);
      }
    }

    fetchPodcasts();

    return () => controller.abort();
  }, []);

  return (
    <main className="app">
      <section className="hero">
        <p className="hero__eyebrow">Podcast Discovery</p>
        <h1 className="hero__title">Find your next favourite podcast</h1>
        <p className="hero__description">
          Browse curated podcast previews, explore genres, and see what has been
          updated recently.
        </p>
      </section>

      {isLoading && <p className="status-message">Loading podcasts...</p>}

      {!isLoading && error && <p className="status-message status-message--error">{error}</p>}

      {!isLoading && !error && podcasts.length === 0 && (
        <p className="status-message">No podcasts were found.</p>
      )}

      {!isLoading && !error && podcasts.length > 0 && <PodcastGrid podcasts={podcasts} />}
    </main>
  );
}

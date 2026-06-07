import { formatRelativeDate } from '../utils/formatDate.js';
import { getGenreNames } from '../utils/genres.js';

/**
 * Displays a single podcast preview card.
 * @param {object} props - Component props.
 * @param {object} props.podcast - Podcast data returned by the API.
 * @returns {JSX.Element} Podcast preview card.
 */
export default function PodcastPreviewCard({ podcast }) {
  const genreNames = getGenreNames(podcast.genres);

  return (
    <article className="podcast-card">
      <img
        className="podcast-card__image"
        src={podcast.image}
        alt={`${podcast.title} podcast cover`}
        loading="lazy"
      />

      <div className="podcast-card__content">
        <h2 className="podcast-card__title">{podcast.title}</h2>

        <p className="podcast-card__meta">
          {podcast.seasons} {podcast.seasons === 1 ? 'season' : 'seasons'}
        </p>

        <div className="podcast-card__genres" aria-label="Podcast genres">
          {genreNames.length > 0 ? (
            genreNames.map((genre) => (
              <span className="podcast-card__genre" key={genre}>
                {genre}
              </span>
            ))
          ) : (
            <span className="podcast-card__genre">Uncategorised</span>
          )}
        </div>

        <p className="podcast-card__updated">
          Updated {formatRelativeDate(podcast.updated)}
        </p>
      </div>
    </article>
  );
}

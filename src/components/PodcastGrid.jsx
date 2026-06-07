import PodcastPreviewCard from './PodcastPreviewCard.jsx';

/**
 * Renders a responsive grid of podcast preview cards.
 * @param {object} props - Component props.
 * @param {object[]} props.podcasts - List of podcast previews.
 * @returns {JSX.Element} Podcast grid.
 */
export default function PodcastGrid({ podcasts }) {
  return (
    <section className="podcast-grid" aria-label="Podcast previews">
      {podcasts.map((podcast) => (
        <PodcastPreviewCard podcast={podcast} key={podcast.id} />
      ))}
    </section>
  );
}

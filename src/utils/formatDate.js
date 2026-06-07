/**
 * Converts an ISO date string into a readable relative time value.
 * @param {string} dateString - Podcast updated date from the API.
 * @returns {string} Human-readable relative time, for example "3 days ago".
 */
export function formatRelativeDate(dateString) {
  if (!dateString) return 'Date unavailable';

  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) return 'Date unavailable';

  const now = new Date();
  const differenceInSeconds = Math.floor((now - date) / 1000);

  if (differenceInSeconds < 60) return 'Just now';

  const units = [
    { label: 'year', seconds: 31536000 },
    { label: 'month', seconds: 2592000 },
    { label: 'week', seconds: 604800 },
    { label: 'day', seconds: 86400 },
    { label: 'hour', seconds: 3600 },
    { label: 'minute', seconds: 60 },
  ];

  const unit = units.find((item) => differenceInSeconds >= item.seconds);
  const value = Math.floor(differenceInSeconds / unit.seconds);

  return `${value} ${unit.label}${value === 1 ? '' : 's'} ago`;
}

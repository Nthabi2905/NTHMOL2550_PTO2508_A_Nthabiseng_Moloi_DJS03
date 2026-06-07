import { genres } from '../../data.js';

/**
 * Builds a lookup object where each genre id points to its genre title.
 * @returns {Record<number, string>} Genre lookup map.
 */
export function createGenreLookup() {
  return genres.reduce((lookup, genre) => {
    lookup[genre.id] = genre.title;
    return lookup;
  }, {});
}

/**
 * Converts podcast genre ids into readable genre names.
 * @param {number[]} genreIds - Genre ids attached to a podcast.
 * @returns {string[]} Readable genre names.
 */
export function getGenreNames(genreIds = []) {
  const genreLookup = createGenreLookup();
  return genreIds.map((id) => genreLookup[id]).filter(Boolean);
}

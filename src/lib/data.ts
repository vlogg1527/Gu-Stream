export type Movie = {
  id: string;
  title: string;
  subtitle?: string;
  posterUrl: string;
  rating: number;
  genres: string[];
  dataAiHint: string;
  status?: string;
  imdbId?: string;
  tvId?: string;
  format?: string;
  nation?: string;
  year?: number;
  modified?: string;
  audioType?: string;
  seriesInfo?: string;
};

export const movies: Movie[] = [];

const allGenres = movies.flatMap((movie) => movie.genres);
export const genres = [...new Set(allGenres)].sort();

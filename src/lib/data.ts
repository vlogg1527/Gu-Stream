export type Movie = {
  id: string;
  title: string;
  posterUrl: string;
  rating: number;
  genres: string[];
  dataAiHint: string;
};

export const movies: Movie[] = [
  {
    id: "1",
    title: "Cosmic Odyssey",
    posterUrl: "https://picsum.photos/seed/movie-1/500/750",
    rating: 8.5,
    genres: ["Sci-Fi", "Adventure"],
    dataAiHint: "sci-fi movie",
  },
  {
    id: "2",
    title: "The Last Stand",
    posterUrl: "https://picsum.photos/seed/movie-3/500/750",
    rating: 7.9,
    genres: ["Action", "Thriller"],
    dataAiHint: "action movie",
  },
  {
    id: "3",
    title: "Echoes of Yesterday",
    posterUrl: "https://picsum.photos/seed/movie-2/500/750",
    rating: 9.1,
    genres: ["Drama", "Romance"],
    dataAiHint: "drama movie",
  },
  {
    id: "4",
    title: "Midnight Heist",
    posterUrl: "https://picsum.photos/seed/movie-5/500/750",
    rating: 8.2,
    genres: ["Thriller", "Crime"],
    dataAiHint: "thriller movie",
  },
  {
    id: "5",
    title: "Galaxy Runners",
    posterUrl: "https://picsum.photos/seed/movie-6/500/750",
    rating: 7.5,
    genres: ["Sci-Fi", "Action"],
    dataAiHint: "space movie",
  },
  {
    id: "6",
    title: "The Jester's Folly",
    posterUrl: "https://picsum.photos/seed/movie-4/500/750",
    rating: 8.8,
    genres: ["Comedy"],
    dataAiHint: "comedy movie",
  },
  {
    id: "7",
    title: "Shadows of the Past",
    posterUrl: "https://picsum.photos/seed/movie-7/500/750",
    rating: 8.4,
    genres: ["Drama", "Mystery"],
    dataAiHint: "detective noir",
  },
  {
    id: "8",
    title: "Blade of the Realm",
    posterUrl: "https://picsum.photos/seed/movie-8/500/750",
    rating: 7.8,
    genres: ["Fantasy", "Action"],
    dataAiHint: "fantasy epic",
  },
  {
    id: "9",
    title: "Neon City 2077",
    posterUrl: "https://picsum.photos/seed/movie-9/500/750",
    rating: 8.9,
    genres: ["Sci-Fi", "Cyberpunk"],
    dataAiHint: "cyberpunk city",
  },
  {
    id: "10",
    title: "A Love to Remember",
    posterUrl: "https://picsum.photos/seed/movie-10/500/750",
    rating: 9.0,
    genres: ["Romance", "Drama"],
    dataAiHint: "romance movie",
  },
  {
    id: "11",
    title: "Dust Devil's Duel",
    posterUrl: "https://picsum.photos/seed/movie-11/500/750",
    rating: 7.2,
    genres: ["Western"],
    dataAiHint: "western movie",
  },
  {
    id: "12",
    title: "Jungle Quest",
    posterUrl: "https://picsum.photos/seed/movie-12/500/750",
    rating: 7.6,
    genres: ["Adventure", "Action"],
    dataAiHint: "adventure movie",
  },
];

const allGenres = movies.flatMap((movie) => movie.genres);
export const genres = [...new Set(allGenres)].sort();

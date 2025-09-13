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
  format?: string;
  nation?: string;
};

export const movies: Movie[] = [
    {
    id: "1",
    title: "Shine",
    subtitle: "Shine",
    posterUrl: "https://picsum.photos/seed/shine-movie/500/750",
    rating: 10.0,
    genres: ["Drama"],
    dataAiHint: "drama movie",
    format: "Phim Bộ",
    nation: "🇹🇭",
  },
  {
    id: "2",
    title: "Quái Vật Số 8 (Phần 2)",
    subtitle: "Kaiju No. 8 (Season 2)",
    posterUrl: "https://picsum.photos/seed/kaiju-no-8/500/750",
    rating: 8.5,
    genres: ["Action", "Sci-Fi"],
    dataAiHint: "anime monster",
    format: "Hoạt Hình",
    nation: "🇯🇵",
  },
  {
    id: "3",
    title: "Sự Xuất Hiện Của Bias",
    subtitle: "My Bias is Showing!",
    posterUrl: "https://picsum.photos/seed/my-bias/500/750",
    rating: 8.0,
    genres: ["Romance", "Comedy"],
    dataAiHint: "korean drama",
    status: "Trailer",
    format: "Phim Bộ",
    nation: "🇰🇷",
  },
  {
    id: "4",
    title: "Bà Hoàng Cự Tháp",
    subtitle: "The Queen of Castle",
    posterUrl: "https://picsum.photos/seed/queen-castle/500/750",
    rating: 7.0,
    genres: ["Drama", "Fantasy"],
    dataAiHint: "fantasy queen",
    format: "Phim Bộ",
    nation: "🇨🇳",
  },
  {
    id: "5",
    title: "Chuyện Chưa Kể Về Kẻ Bất Tử",
    subtitle: "Revamp: The Undead Story",
    posterUrl: "https://picsum.photos/seed/undead-story/500/750",
    rating: 8.0,
    genres: ["Action", "Thriller"],
    dataAiHint: "action thriller",
    format: "Phim Bộ",
    nation: "🇹🇭",
  },
  {
    id: "6",
    title: "Bọ Ngựa",
    subtitle: "Queen Mantis",
    posterUrl: "https://picsum.photos/seed/queen-mantis/500/750",
    rating: 0.0,
    genres: ["Thriller", "Crime"],
    dataAiHint: "crime thriller",
    format: "Phim Bộ",
    nation: "🇰🇷",
  },
  {
    id: "7",
    title: "Thiếu Niên Dũng Cảm",
    subtitle: "The Dauntless Youths",
    posterUrl: "https://picsum.photos/seed/dauntless-youths/500/750",
    rating: 0.0,
    genres: ["Action", "Adventure"],
    dataAiHint: "adventure action",
    imdbId: "N/A",
    format: "Phim Bộ",
    nation: "🇨🇳",
  },
  {
    id: "8",
    title: "Blade of the Realm",
    posterUrl: "https://picsum.photos/seed/movie-8/500/750",
    rating: 7.8,
    genres: ["Fantasy", "Action"],
    dataAiHint: "fantasy epic",
    format: "Phim Bộ"
  },
  {
    id: "9",
    title: "Neon City 2077",
    posterUrl: "https://picsum.photos/seed/movie-9/500/750",
    rating: 8.9,
    genres: ["Sci-Fi", "Cyberpunk"],
    dataAiHint: "cyberpunk city",
    format: "Phim Bộ"
  },
  {
    id: "10",
    title: "A Love to Remember",
    posterUrl: "https://picsum.photos/seed/movie-10/500/750",
    rating: 9.0,
    genres: ["Romance", "Drama"],
    dataAiHint: "romance movie",
    format: "Phim Bộ"
  },
  {
    id: "11",
    title: "Dust Devil's Duel",
    posterUrl: "https://picsum.photos/seed/movie-11/500/750",
    rating: 7.2,
    genres: ["Western"],
    dataAiHint: "western movie",
    format: "Phim Bộ"
  },
  {
    id: "12",
    title: "Jungle Quest",
    posterUrl: "https://picsum.photos/seed/movie-12/500/750",
    rating: 7.6,
    genres: ["Adventure", "Action"],
    dataAiHint: "adventure movie",
    format: "Phim Bộ"
  },
];

const allGenres = movies.flatMap((movie) => movie.genres);
export const genres = [...new Set(allGenres)].sort();

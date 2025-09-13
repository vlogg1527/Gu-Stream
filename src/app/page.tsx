import Header from "@/components/layout/header";
import { MovieTable } from "@/components/movie/movie-table";
import type { Movie } from "@/lib/data";

async function getLatestMovies() {
  try {
    const res = await fetch('https://cf.minzutv.com/api/latest_update', {
      next: { revalidate: 3600 } // Revalidate every hour
    });
    if (!res.ok) {
      console.error("Failed to fetch movies:", res.statusText);
      return [];
    }
    const data = await res.json();
    
    // The API sometimes returns an array directly, sometimes an object with a 'movies' property.
    // It can also return an empty object {}.
    const moviesData = Array.isArray(data) ? data : data?.movies;

    if (!Array.isArray(moviesData)) {
      // Log for debugging only if the response is not an empty object and doesn't contain a 'movies' property.
      if (data && typeof data === 'object' && Object.keys(data).length > 0 && !Object.prototype.hasOwnProperty.call(data, 'movies')) {
        console.error("API response is not in the expected format or movies is not an array:", data);
      }
      return [];
    }
    
    const movies = moviesData.map((movie: any) => ({
      id: movie.slug,
      title: movie.name,
      subtitle: movie.origin_name,
      posterUrl: movie.poster_url,
      rating: movie.tmdb?.vote_average ?? 0,
      genres: movie.category?.map((c: any) => c.name) ?? [],
      dataAiHint: 'movie poster',
      status: movie.episode_current,
      imdbId: movie.tmdb?.id ? `tmdb-${movie.tmdb.id}` : (movie.imdb?.id || 'N/A'),
      format: movie.type,
      nation: movie.country?.name,
      year: movie.year,
      modified: movie.modified?.time,
    }));

    return movies as Movie[];
  } catch (error) {
    console.error("Error fetching latest movies:", error);
    return [];
  }
}

export default async function Home() {
  const movies = await getLatestMovies();

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <MovieTable movies={movies} />
      </main>
    </div>
  );
}

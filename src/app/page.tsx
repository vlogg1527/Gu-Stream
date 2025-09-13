import Header from "@/components/layout/header";
import { MovieTable, type PaginationInfo } from "@/components/movie/movie-table";
import type { Movie } from "@/lib/data";

async function getLatestMovies(page: number = 1): Promise<{ movies: Movie[], pagination: PaginationInfo }> {
  const defaultPagination: PaginationInfo = {
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
  };

  try {
    const res = await fetch(`https://cf.minzutv.com/api/latest_update?page=${page}`, {
      next: { revalidate: 3600 } // Revalidate every hour
    });
    if (!res.ok) {
      console.error("Failed to fetch movies:", res.statusText);
      return { movies: [], pagination: defaultPagination };
    }
    const data = await res.json();
    
    const moviesData = data?.items;

    if (!Array.isArray(moviesData)) {
       console.error("API response is not in the expected format or items is not an array:", data);
      return { movies: [], pagination: defaultPagination };
    }
    
    const movies = moviesData.map((movie: any) => ({
      id: movie.slug,
      title: movie.title,
      subtitle: movie.origin_name,
      posterUrl: movie.posterUrl,
      rating: movie.rating ?? 0,
      genres: movie.category ? [movie.category] : [],
      dataAiHint: 'movie poster',
      status: movie.seriesStatus ?? movie.qualityInfo,
      imdbId: movie.tmdbId ?? movie.imdbId,
      tvId: movie.id ? `${movie.id}` : null,
      format: movie.contentType,
      nation: movie.country?.name,
      year: movie.year,
      modified: movie.updated_at,
      audioType: movie.audioType,
      seriesInfo: movie.seriesInfo,
    }));

    const pagination: PaginationInfo = {
      currentPage: data.pagination?.page ?? 1,
      totalPages: data.pagination?.total_pages ?? 1,
      totalItems: data.pagination?.total_items ?? movies.length,
    };

    return { movies: movies as Movie[], pagination };
  } catch (error) {
    console.error("Error fetching latest movies:", error);
    return { movies: [], pagination: defaultPagination };
  }
}

export default async function Home({ searchParams }: { searchParams: { [key: string]: string | string[] | undefined } }) {
  const page = typeof searchParams.page === 'string' ? Number(searchParams.page) : 1;
  const { movies, pagination } = await getLatestMovies(page);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <MovieTable movies={movies} pagination={pagination} />
      </main>
    </div>
  );
}

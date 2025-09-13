import Header from "@/components/layout/header";
import { MovieTable, type PaginationInfo } from "@/components/movie/movie-table";
import type { Movie } from "@/lib/data";
import { InfoCard } from "@/components/info-card";
import { Tv, Server, Zap, Wallet, Film, Code } from "lucide-react";
import { Badge } from "@/components/ui/badge";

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
        <div className="grid gap-6 mb-8 md:grid-cols-2">
            <InfoCard
                icon={<Film className="w-5 h-5" />}
                title="OPHIM"
                heading="Huge movie library"
                description="Continuous updates from new blockbusters to classic series"
            >
                 <div className="flex items-center text-sm text-muted-foreground mt-4 gap-4">
                    <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-sky-500"></span>
                        <span>Today: 59</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-green-500"></span>
                        <span>Total: {pagination.totalItems.toLocaleString()}</span>
                    </div>
                </div>
            </InfoCard>
            <InfoCard
                icon={<Zap className="w-5 h-5 text-green-400" />}
                title="FAST STREAMING"
                heading="Smooth viewing - No lag"
                description="Large bandwidth CDN infrastructure, ensuring fast and stable transmission speed"
            >
                <div className="flex items-center text-sm text-muted-foreground mt-4 gap-4">
                    <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-sky-500"></span>
                        <span>99.9% Uptime</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-green-500"></span>
                        <span>100+ Gbps</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-purple-500"></span>
                        <span>~30ms Ping</span>
                    </div>
                </div>
            </InfoCard>
             <InfoCard
              icon={<Server className="w-5 h-5" />}
              title="CMS & API"
              heading="Maximum savings for Developers"
              description="No server, no storage worries - Easy API integration"
            >
                <div className="flex items-center text-sm text-muted-foreground mt-4 gap-2">
                    <Badge variant="outline" className="border-purple-500/50">API</Badge>
                    <Badge variant="outline" className="border-purple-500/50">RESTful</Badge>
                    <Badge variant="outline" className="border-green-500/50">CMS</Badge>
                    <Badge variant="outline" className="border-green-500/50">Open Source</Badge>
                </div>
            </InfoCard>
             <InfoCard
              icon={<Wallet className="w-5 h-5" />}
              title="100% Free"
              heading="No royalties, no limits"
              description="Everything is free"
            >
                 <div className="flex items-center text-sm text-muted-foreground mt-4 gap-2">
                    <Badge variant="outline" className="border-green-500/50">FREE</Badge>
                    <span>No strings attached</span>
                    <span>•</span>
                    <span>Free to use</span>
                     <span>•</span>
                    <span>Supportive community</span>
                </div>
            </InfoCard>
        </div>

        <MovieTable movies={movies} pagination={pagination} />
      </main>
    </div>
  );
}

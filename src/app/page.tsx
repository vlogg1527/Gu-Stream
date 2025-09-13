import Header from "@/components/layout/header";
import type { Movie } from "@/lib/data";
import { InfoCard } from "@/components/info-card";
import { Film, Server, Wallet, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Suspense } from "react";
import { MovieTable, type PaginationInfo } from "@/components/movie/movie-table";
import { MovieTableSkeleton } from "@/components/movie/movie-table-skeleton";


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

async function LatestMovies({ currentPage }: { currentPage: number }) {
  const { movies, pagination } = await getLatestMovies(currentPage);
  return <MovieTable movies={movies} pagination={pagination} />;
}

export default async function Home({ searchParams }: { searchParams: { [key: string]: string | string[] | undefined } }) {
  const page = typeof searchParams.page === 'string' ? Number(searchParams.page) : 1;
  const { pagination } = await getLatestMovies(page); // Fetch pagination info once for the current page

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="grid gap-6 mb-8 md:grid-cols-2 lg:grid-cols-4">
            <InfoCard
                icon={<Film />}
                iconClassName="text-primary"
                title="Movie&Series"
                titleClassName="text-primary"
                heading="Huge movie library"
                description="Continuous updates from new blockbusters to classic series"
                className="relative overflow-hidden"
            >
                 <div className="absolute top-0 right-0 h-full w-2/5 pointer-events-none">
                    <svg viewBox="0 0 100 100" className="absolute -right-10 -top-6 h-40 w-40 text-card-foreground/5" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath="url(#clip0_1_2)">
                        <path d="M5.63223 93.5355L93.5356 5.6322L87.9033 -1.13522e-06L-4.43207e-07 87.9033L5.63223 93.5355Z" fill="currentColor"/>
                        <path d="M12.0711 100L100 12.071L87.9289 -1.09623e-06L-1.22175e-06 87.9289L12.0711 100Z" fill="currentColor"/>
                        <rect x="23" y="12" width="18" height="42" rx="2" fill="currentColor" fillOpacity="0.5"/>
                        <rect x="25" y="14" width="14" height="6" rx="1" fill="hsl(var(--background))"/>
                        <rect x="25" y="22" width="14" height="2" rx="1" fill="hsl(var(--background))"/>
                         <rect x="25" y="26" width="8" height="2" rx="1" fill="hsl(var(--primary))"/>
                        <rect x="58" y="32" width="18" height="42" rx="2" fill="currentColor" fillOpacity="0.5"/>
                        <rect x="60" y="34" width="14" height="6" rx="1" fill="hsl(var(--background))"/>
                        <rect x="60" y="42" width="14" height="2" rx="1" fill="hsl(var(--background))"/>
                         <rect x="60" y="46" width="8" height="2" rx="1" fill="hsl(var(--primary))"/>
                        <rect x="83" y="58" width="18" height="42" rx="2" fill="currentColor" fillOpacity="0.5"/>
                        <rect x="85" y="60" width="14" height="6" rx="1" fill="hsl(var(--background))"/>
                        <rect x="85" y="68" width="14" height="2" rx="1" fill="hsl(var(--background))"/>
                        </g>
                        <defs>
                        <clipPath id="clip0_1_2">
                        <rect width="100" height="100" fill="white"/>
                        </clipPath>
                        </defs>
                    </svg>
                 </div>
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

        <Suspense fallback={<MovieTableSkeleton />}>
          <LatestMovies currentPage={page} />
        </Suspense>
      </main>
    </div>
  );
}

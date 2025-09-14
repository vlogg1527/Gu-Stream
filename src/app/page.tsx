import Header from "@/components/layout/header";
import type { Movie } from "@/lib/data";
import { InfoCard } from "@/components/info-card";
import { Film, Server, Wallet, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Suspense } from "react";
import { MovieTable, type PaginationInfo } from "@/components/movie/movie-table";
import { MovieTableSkeleton } from "@/components/movie/movie-table-skeleton";
import { CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { InfoCardsAnimated } from "@/components/info-cards-animated";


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
      totalPages: data.pagination?.total_pages ?? 10, // API returns total_pages: null
      totalItems: data.pagination?.total_items ?? movies.length,
    };

    return { movies: movies as Movie[], pagination };
  } catch (error) {
    console.error("Error fetching latest movies:", error);
    return { movies: [], pagination: defaultPagination };
  }
}

async function LatestMovies({ searchParams }: { searchParams: { [key: string]: string | string[] | undefined } }) {
  const page = typeof searchParams.page === 'string' ? Number(searchParams.page) : 1;
  const { movies, pagination } = await getLatestMovies(page);
  return <MovieTable movies={movies} pagination={pagination} />;
}

export default async function Home({ searchParams }: { searchParams: { [key: string]: string | string[] | undefined } }) {
  const page = typeof searchParams.page === 'string' ? Number(searchParams.page) : 1;
  const { pagination } = await getLatestMovies(page); 

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <InfoCardsAnimated>
          <InfoCard className="relative overflow-hidden">
              <CardHeader>
                  <CardTitle className="text-sm font-medium flex items-center gap-2 text-primary">
                    <Film className="w-5 h-5 text-primary" />
                    Movie&Series
                  </CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                  <div className="text-2xl font-bold">Huge movie library</div>
                  <p className="text-xs text-muted-foreground">Continuous updates from new blockbusters to classic series</p>
                  <div className="absolute top-0 right-0 h-full w-2/5 pointer-events-none -z-10">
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
                  <div className="flex items-center text-sm text-muted-foreground mt-4 gap-4 p-2 bg-black/20 rounded-md">
                      <div className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-sky-500"></span>
                          <span>Today: 59</span>
                      </div>
                      <div className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-green-500"></span>
                          <span>Total: {pagination.totalItems.toLocaleString()}</span>
                      </div>
                  </div>
              </CardContent>
          </InfoCard>

          <InfoCard className="relative overflow-hidden">
                <CardHeader>
                  <CardTitle className="text-sm font-medium flex items-center gap-2 text-green-400">
                    <Zap className="w-5 h-5" />
                    FAST STREAMING
                  </CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                  <div className="text-2xl font-bold">Smooth viewing - No lag</div>
                  <p className="text-xs text-muted-foreground">Large bandwidth CDN infrastructure, ensuring fast and stable transmission speed</p>
                   <div className="absolute top-0 right-0 h-full w-2/5 pointer-events-none -z-10">
                       <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className="absolute -right-12 -top-12 h-48 w-48 text-card-foreground/5" fill="none">
                        <g clipPath="url(#clip0_2_2)">
                        <path d="M50 100C77.6142 100 100 77.6142 100 50C100 22.3858 77.6142 0 50 0C22.3858 0 0 22.3858 0 50C0 77.6142 22.3858 100 50 100Z" fill="currentColor"/>
                        <path d="M50 90C72.0914 90 90 72.0914 90 50C90 27.9086 72.0914 10 50 10C27.9086 10 10 27.9086 10 50C10 72.0914 27.9086 90 50 90Z" stroke="hsl(var(--background))" strokeWidth="2" strokeMiterlimit="10"/>
                        <path d="M30 50H70" stroke="hsl(var(--background))" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M50 30V70" stroke="hsl(var(--background))" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M36 30C36 33.3137 33.3137 36 30 36C26.6863 36 24 33.3137 24 30C24 26.6863 26.6863 24 30 24C33.3137 24 36 26.6863 36 30Z" fill="currentColor" fillOpacity="0.5"/>
                        <path d="M82 68C82 71.3137 79.3137 74 76 74C72.6863 74 70 71.3137 70 68C70 64.6863 72.6863 62 76 62C79.3137 62 82 64.6863 82 68Z" fill="currentColor" fillOpacity="0.5"/>
                        </g>
                        <defs>
                        <clipPath id="clip0_2_2">
                        <rect width="100" height="100" fill="white"/>
                        </clipPath>
                        </defs>
                        </svg>
                  </div>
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
              </CardContent>
          </InfoCard>
            <InfoCard>
              <CardHeader>
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <Server className="w-5 h-5" />
                    CMS & API
                  </CardTitle>
              </CardHeader>
              <CardContent>
                  <div className="text-2xl font-bold">Maximum savings for Developers</div>
                  <p className="text-xs text-muted-foreground">No server, no storage worries - Easy API integration</p>
                  <div className="flex items-center text-sm text-muted-foreground mt-4 gap-2">
                      <Badge variant="outline" className="border-purple-500/50 text-purple-400">API</Badge>
                      <Badge variant="outline" className="border-purple-500/50 text-purple-400">RESTful</Badge>
                      <Badge variant="outline" className="border-green-500/50 text-green-400">CMS</Badge>
                      <Badge variant="outline" className="border-green-500/50 text-green-400">Open Source</Badge>
                  </div>
              </CardContent>
          </InfoCard>
            <InfoCard>
              <CardHeader>
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                      <Wallet className="w-5 h-5" />
                      100% Free
                  </CardTitle>
              </CardHeader>
              <CardContent>
                  <div className="text-2xl font-bold">No royalties, no limits</div>
                  <p className="text-xs text-muted-foreground">Everything is free</p>
                  <div className="flex flex-wrap items-center text-sm text-muted-foreground mt-4 gap-2 p-2 bg-black/20 rounded-md">
                      <Badge variant="outline" className="border-green-500/50 bg-green-500/20 text-white">FREE</Badge>
                      <span>No strings attached</span>
                      <span className="hidden sm:inline">•</span>
                      <span>Free to use</span>
                      <span className="hidden sm:inline">•</span>
                      <span>Supportive community</span>
                  </div>
              </CardContent>
          </InfoCard>
        </InfoCardsAnimated>

        <Suspense fallback={<MovieTableSkeleton />}>
          <LatestMovies searchParams={searchParams} />
        </Suspense>
      </main>
    </div>
  );
}

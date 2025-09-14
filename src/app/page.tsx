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
    
    const moviesData = data.items;

    if (!Array.isArray(moviesData)) {
       console.error("API response is not in the expected format or items is not an array:", data);
      return { movies: [], pagination: defaultPagination };
    }
    
    const movies = moviesData.map((movie: any) => {
       const posterUrl = movie.poster && typeof movie.poster === 'string' && movie.poster.startsWith('http') 
        ? movie.poster
        : `https://img.ophim1.cc/uploads/movies/${movie.poster || ''}`;

      return {
        id: movie.slug,
        title: movie.name,
        subtitle: movie.native_name,
        posterUrl: posterUrl,
        rating: movie.imdb_rating ?? 0,
        genres: movie.genres ? movie.genres.map((g: any) => g.name) : [],
        dataAiHint: 'movie poster',
        status: movie.current_episode,
        imdbId: movie.imdb_id,
        tvId: movie.id ? `${movie.id}` : null,
        format: movie.is_movie ? 'movie' : 'series',
        nation: movie.country?.name,
        year: movie.year,
        modified: movie.last_modified,
        audioType: movie.audio,
        seriesInfo: movie.total_episodes,
      }
    });

    const pagination: PaginationInfo = {
      currentPage: data.pagination.page ?? 1,
      totalPages: data.pagination.total_pages ?? 1,
      totalItems: data.pagination.total_items ?? movies.length,
    };

    return { movies: movies as Movie[], pagination };
  } catch (error) {
    console.error("Error fetching latest movies:", error);
    return { movies: [], pagination: defaultPagination };
  }
}

async function LatestMovies({ searchParams }: { searchParams: { [key: string]: string | string[] | undefined } }) {
  const page = typeof searchParams?.page === 'string' ? Number(searchParams.page) : 1;
  const { movies, pagination } = await getLatestMovies(page);
  return <MovieTable movies={movies} pagination={pagination} />;
}

export default async function Home({ searchParams }: { searchParams: { [key: string]: string | string[] | undefined } }) {
  const page = typeof searchParams?.page === 'string' ? Number(searchParams.page) : 1;
  const { pagination } = await getLatestMovies(page); // Fetch pagination info once for the current page

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <InfoCardsAnimated>
          <InfoCard className="relative overflow-hidden">
              <CardHeader className="relative h-[180px] overflow-hidden rounded-t-2xl p-6 flex flex-col justify-end">
                  <div className="absolute w-full h-full right-0 top-0 flex justify-end">
                      <div className="bg-card-data bg-cover bg-center w-[200px] h-[200px] rounded-2xl opacity-70" style={{backgroundImage: "url(\"data:image/svg+xml,%3csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3e%3cpath d='M5.63223 93.5355L93.5356 5.6322L87.9033 0L0 87.9033L5.63223 93.5355Z' fill='hsl(var(--card-foreground))' fill-opacity='0.05'/%3e%3cpath d='M12.0711 100L100 12.071L87.9289 0L0 87.9289L12.0711 100Z' fill='hsl(var(--card-foreground))' fill-opacity='0.05'/%3e%3crect x='23' y='12' width='18' height='42' rx='2' fill='hsl(var(--card-foreground))' fill-opacity='0.1'/%3e%3crect x='25' y='14' width='14' height='6' rx='1' fill='hsl(var(--background))'/%3e%3crect x='25' y='22' width='14' height='2' rx='1' fill='hsl(var(--background))'/%3e%3crect x='25' y='26' width='8' height='2' rx='1' fill='hsl(var(--primary))'/%3e%3crect x='58' y='32' width='18' height='42' rx='2' fill='hsl(var(--card-foreground))' fill-opacity='0.1'/%3e%3crect x='60' y='34' width='14' height='6' rx='1' fill='hsl(var(--background))'/%3e%3crect x='60' y='42' width='14' height='2' rx='1' fill='hsl(var(--background))'/%3e%3crect x='60' y='46' width='8' height='2' rx='1' fill='hsl(var(--primary))'/%3e%3crect x='83' y='58' width='18' height='42' rx='2' fill='hsl(var(--card-foreground))' fill-opacity='0.1'/%3e%3crect x='85' y='60' width='14' height='6' rx='1' fill='hsl(var(--background))'/%3e%3crect x='85' y='68' width='14' height='2' rx='1' fill='hsl(var(--background))'/%3e%3c/svg%3e\")"}}></div>
                  </div>
                  <div className="absolute inset-0 dark:bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                  <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-3">
                          <svg height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" className="text-primary"><path color="currentColor" d="M9.494 21.072c-3.46 0-5.2 0-6.51-1.08c-.22-.17-.44-.39-.65-.65c-1.08-1.32-1.08-3.06-1.08-6.52s0-5.2 1.08-6.52c.22-.26.44-.48.67-.66c1.3-1.07 3.04-1.07 6.5-1.07s5.2 0 6.51 1.08c.22.17.44.39.65.65c.683.836.934 1.84 1.026 3.34l1.304-1.74c.4-.52 1.02-.83 1.67-.83c1.15 0 2.08.93 2.08 2.08v7.34c0 1.15-.93 2.08-2.08 2.08h-.01c-.65 0-1.27-.31-1.66-.83l-1.304-1.74c-.092 1.5-.343 2.501-1.026 3.33c-.21.26-.44.48-.66.66c-1.31 1.08-3.05 1.08-6.51 1.08m0-15c-3.1 0-4.66 0-5.56.74c-.16.13-.31.27-.45.45c-.74.9-.74 2.46-.74 5.56s0 4.66.74 5.56c.14.17.29.32.44.44c.91.75 2.47.75 5.57.75s4.66 0 5.56-.74h.01c.15-.12.3-.26.44-.44c.74.9-.74-2.46.74-5.56s0-4.66-.74-5.56c-.14-.17-.29-.32-.44-.44c-.91-.75-2.47-.75-5.57-.75zm8.25 7.5l2.45 3.27c.11.14.28.23.47.23c.32 0 .58-.26.58-.58v-7.34a.58.58 0 0 0-.58-.58c-.18 0-.36.09-.47.23l-2.45 3.27zm-10.5-.75c0 1.24 1.01 2.25 2.25 2.25s2.25-1.01 2.25-2.25s-1.01-2.25-2.25-2.25s-2.25 1.01-2.25 2.25" fill="currentColor" fillRule="evenodd"></path></svg>
                          <span className="text-primary font-semibold text-sm uppercase tracking-wide">Movie&Series</span>
                      </div>
                      <div className="font-bold text-2xl mb-2 text-white drop-shadow-lg">Huge movie library</div>
                      <p className="text-muted-foreground text-sm leading-relaxed">Continuous updates from new blockbusters to classic series</p>
                  </div>
              </CardHeader>
              <CardContent className="p-2 bg-black/20">
                  <div className="flex justify-center items-center gap-2 md:gap-6">
                      <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                          <span className="text-sm font-medium text-muted-foreground">Today: <span className="font-bold text-white">59</span></span>
                      </div>
                      <div className="shrink-0 bg-border/50 border-none w-px h-4" role="separator"></div>
                      <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                           <span className="text-sm font-medium text-muted-foreground">Total: <span className="font-bold text-white">{pagination.totalItems.toLocaleString()}</span></span>
                      </div>
                  </div>
              </CardContent>
          </InfoCard>

          <InfoCard className="relative overflow-hidden lg:col-span-2">
              <CardHeader className="relative h-[180px] overflow-hidden rounded-t-2xl p-6 flex flex-col justify-end">
                  <div className="absolute w-full h-full right-0 top-0">
                      <div className="w-full h-full rounded-t-2xl opacity-70" style={{backgroundImage: "url(\"data:image/svg+xml,%3csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3e%3cg clip-path='url(%23clip0_2_2)'%3e%3cpath d='M50 100C77.6142 100 100 77.6142 100 50C100 22.3858 77.6142 0 50 0C22.3858 0 0 22.3858 0 50C0 77.6142 22.3858 100 50 100Z' fill='hsl(var(--card-foreground))' fill-opacity='0.05'/%3e%3cpath d='M50 90C72.0914 90 90 72.0914 90 50C90 27.9086 72.0914 10 50 10C27.9086 10 10 27.9086 10 50C10 72.0914 27.9086 90 50 90Z' stroke='hsl(var(--background))' stroke-width='2' stroke-miterlimit='10'/%3e%3cpath d='M30 50H70' stroke='hsl(var(--background))' stroke-width='2' stroke-miterlimit='10' stroke-linecap='round' stroke-linejoin='round'/%3e%3cpath d='M50 30V70' stroke='hsl(var(--background))' stroke-width='2' stroke-miterlimit='10' stroke-linecap='round' stroke-linejoin='round'/%3e%3cpath d='M36 30C36 33.3137 33.3137 36 30 36C26.6863 36 24 33.3137 24 30C24 26.6863 26.6863 24 30 24C33.3137 24 36 26.6863 36 30Z' fill='hsl(var(--card-foreground))' fill-opacity='0.1'/%3e%3cpath d='M82 68C82 71.3137 79.3137 74 76 74C72.6863 74 70 71.3137 70 68C70 64.6863 72.6863 62 76 62C79.3137 62 82 64.6863 82 68Z' fill='hsl(var(--card-foreground))' fill-opacity='0.1'/%3e%3c/g%3e%3c/svg%3e\")", backgroundSize: 'cover', backgroundPosition: 'center'}}></div>
                  </div>
                  <div className="absolute inset-0 dark:bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                  <div className="relative z-10">
                       <div className="flex items-center gap-3 mb-3">
                           <Zap className="w-6 h-6 text-green-400" />
                           <span className="text-green-400 font-semibold text-sm uppercase tracking-wide">Fast Streaming</span>
                       </div>
                       <div className="font-bold text-2xl mb-2 text-white drop-shadow-lg">Smooth viewing - No lag</div>
                       <p className="text-muted-foreground text-sm leading-relaxed max-w-lg">Large bandwidth CDN infrastructure, ensuring fast and stable transmission speed</p>
                  </div>
              </CardHeader>
              <CardContent className="p-2 bg-black/20">
                  <div className="flex justify-center items-center gap-2 md:gap-6">
                      <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                          <span className="text-sm font-medium text-muted-foreground">99.9% Uptime</span>
                      </div>
                      <div className="shrink-0 bg-border/50 border-none w-px h-4" role="separator"></div>
                      <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                           <span className="text-sm font-medium text-muted-foreground">100+ Gbps</span>
                      </div>
                      <div className="shrink-0 bg-border/50 border-none w-px h-4" role="separator"></div>
                       <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                           <span className="text-sm font-medium text-muted-foreground">~30ms Ping</span>
                      </div>
                  </div>
              </CardContent>
          </InfoCard>

            <InfoCard className="relative overflow-hidden lg:col-span-2">
              <CardHeader className="relative h-[180px] overflow-hidden rounded-t-2xl p-6 flex flex-col justify-end">
                  <div className="absolute w-full h-full right-0 top-0 flex justify-end">
                      <div className="w-[200px] h-[200px] rounded-2xl" style={{backgroundImage: "url(\"data:image/svg+xml,%3csvg height='24' viewBox='0 0 24 24' width='24' xmlns='http://www.w3.org/2000/svg' class='w-full h-full text-red-500/50'%3e%3cpath d='M23.642 5.43a.4.4 0 0 1 .014.1v5.149c0 .135-.073.26-.189.326l-4.323 2.49v4.934a.38.38 0 0 1-.188.326L9.93 23.949a.3.3 0 0 1-.066.027l-.024.01a.35.35 0 0 1-.192 0q-.016-.005-.03-.012q-.031-.01-.062-.025L.533 18.755a.38.38 0 0 1-.189-.326V2.974q0-.05.014-.098c.003-.012.01-.02.014-.032a.4.4 0 0 1 .023-.058c.004-.013.015-.022.023-.033l.033-.045l.037-.027q.02-.018.041-.034H.53L5.043.05a.38.38 0 0 1 .375 0L9.93 2.647h.002q.021.015.04.033l.038.027c.013.014.02.03.033.045c.008.011.02.021.025.033q.014.029.024.058c.003.011.01.021.013.032q.014.047.014.098v9.652l3.76-2.164V5.527q0-.05.013-.098q.007-.014.013-.032l.024-.059c.007-.012.018-.02.025-.033l.033-.043q.019-.017.037-.028q.02-.017.041-.032h.001l4.513-2.598a.38.38 0 0 1 .375 0l4.513 2.598c.016.01.027.021.042.031l.036.028l.034.044c.008.012.019.021.024.033a.3.3 0 0 1 .024.06q.01.015.015.032m-.74 5.032V6.179l-1.578.908l-2.182 1.256v4.283zm-4.51 7.75v-4.287l-2.147 1.225l-6.126 3.498v4.325zM1.093 3.624v14.588l8.273 4.761v-4.325l-4.322-2.445l-.002-.003H5.04L5 16.169l-.035-.027l-.001-.002q-.018-.018-.031-.04q-.016-.016-.028-.036h-.002l-.02-.047c-.006-.016-.014-.027-.018-.043l-.008-.057q-.005-.02-.006-.041V5.789l-2.18-1.257zM5.23.81L1.47 2.974l3.76 2.164l3.758-2.164zm1.956 13.505l2.182-1.256V3.624l-1.58.91l-2.182 1.255v9.435zm11.581-10.95l-3.76 2.163l3.76 2.163l3.759-2.164zm-.376 4.978L16.21 7.087l-1.58-.907v4.283l2.182 1.256l1.58.908zm-8.65 9.654l5.514-3.148l2.756-1.572l-3.757-2.163l-4.323 2.489l-3.941 2.27z' fill='currentColor'/%3e%3c/svg%3e\")", backgroundSize: 'contain', backgroundRepeat: 'no-repeat', backgroundPosition: 'center'}}></div>
                  </div>
                   <div className="absolute inset-0 dark:bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                  <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-3">
                          <Server className="w-6 h-6 text-red-400" />
                          <svg height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-primary"><path d="M21.469 6.825c.84 1.537 1.318 3.3 1.318 5.175c0 3.979-2.156 7.456-5.363 9.325l3.295-9.527c.615-1.54.82-2.771.82-3.864c0-.405-.026-.78-.07-1.11m-7.981.105c.647-.03 1.232-.105 1.232-.105c.582-.075.514-.93-.067-.899c0 0-1.755.135-2.88.135c-1.064 0-2.85-.15-2.85-.15c-.585-.03-.661.855-.075.885c0 0 .54.061 1.125.09l1.68 4.605l-2.37 7.08L5.354 6.9c.649-.03 1.234-.1 1.234-.1c.585-.075.516-.93-.065-.896c0 0-1.746.138-2.874.138c-.2 0-.438-.008-.69-.015C4.911 3.15 8.235 1.215 12 1.215c2.809 0 5.365 1.072 7.286 2.833c-.046-.003-.091-.009-.141-.009c-1.06 0-1.812.923-1.812 1.914c0 .89.513 1.643 1.06 2.531c.411.72.89 1.643.89 2.977c0 .915-.354 1.994-.821 3.479l-1.075 3.585l-3.9-11.61zM12 22.784c-1.059 0-2.081-.153-3.048-.437l3.237-9.406l3.315 9.087q.036.078.078.149c-1.12.393-2.325.609-3.582.609M1.211 12c0-1.564.336-3.05.935-4.39L7.29 21.709A10.79 10.79 0 0 1 1.211 12M12 0C5.385 0 0 5.385 0 12s5.385 12 12 12s12-5.385 12-12S18.615 0 12 0" fill="currentColor"></path></svg>
                           <span className="text-yellow-400 text-sm font-semibold uppercase tracking-wide">CMS &amp; API</span>
                      </div>
                      <div className="font-bold text-2xl mb-2 text-white drop-shadow-lg">Maximum savings for Developers</div>
                      <p className="text-muted-foreground text-sm leading-relaxed max-w-lg">No server, no storage worries - Easy API integration</p>
                  </div>
              </CardHeader>
               <CardContent className="p-2 bg-black/20">
                    <div className="flex justify-center items-center gap-6">
                        <div className="flex items-center gap-2">
                             <span className="text-xs font-bold bg-purple-500/20 text-purple-400 px-2 py-1 rounded-full">API</span>
                             <span className="text-sm font-medium text-muted-foreground">RESTful</span>
                        </div>
                        <div className="shrink-0 bg-border/50 border-none w-px h-4" role="separator"></div>
                        <div className="flex items-center gap-2">
                             <span className="text-xs font-bold bg-green-500/20 text-green-400 px-2 py-1 rounded-full">CMS</span>
                             <span className="text-sm font-medium text-muted-foreground">Open Source</span>
                        </div>
                    </div>
              </CardContent>
          </InfoCard>

            <InfoCard className="relative overflow-hidden">
              <CardHeader className="relative h-[180px] overflow-hidden rounded-t-2xl p-6 flex flex-col justify-end">
                   <div className="absolute w-full h-full right-0 top-0 flex justify-end">
                       <div className="w-[200px] h-[200px] rounded-2xl" style={{backgroundImage: "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' class='w-full h-full text-green-500/50'%3e%3cpath d='M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z'/%3e%3cpath d='M8 14s1.5 2 4 2 4-2 4-2'/%3e%3cpath d='M9 9h.01'/%3e%3cpath d='M15 9h.01'/%3e%3c/svg%3e\")", backgroundSize: 'contain', backgroundRepeat: 'no-repeat', backgroundPosition: 'center'}}></div>
                  </div>
                  <div className="absolute inset-0 dark:bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                  <div className="relative z-10">
                      <div className="font-bold text-2xl mb-2 text-white drop-shadow-lg">100% Free</div>
                      <p className="text-muted-foreground text-sm leading-relaxed">No royalties, no limits</p>
                  </div>
              </CardHeader>
              <CardContent className="p-2 bg-black/20">
                  <div className="text-center space-y-2">
                       <div className="flex flex-col md:flex-row justify-center items-center gap-2">
                           <span className="text-xs font-bold bg-green-500/20 text-green-400 px-2 py-1 rounded-full">FREE</span>
                           <span className="text-sm font-medium text-muted-foreground">No strings attached • Free to use • Supportive community</span>
                       </div>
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

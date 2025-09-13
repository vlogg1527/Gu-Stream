import Header from "@/components/layout/header";
import { MovieBrowser } from "@/components/movie/movie-browser";
import { movies, genres } from "@/lib/data";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <MovieBrowser movies={movies} genres={genres} />
      </main>
    </div>
  );
}

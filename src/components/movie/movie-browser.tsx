"use client";

import { useState, useMemo } from "react";
import type { Movie } from "@/lib/data";
import { FilterControls } from "./filter-controls";
import { MovieList } from "./movie-list";

type MovieBrowserProps = {
  movies: Movie[];
  genres: string[];
};

export function MovieBrowser({ movies, genres }: MovieBrowserProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");

  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      const matchesGenre = selectedGenre
        ? movie.genres.includes(selectedGenre)
        : true;
      const matchesSearch = movie.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      return matchesGenre && matchesSearch;
    });
  }, [movies, searchQuery, selectedGenre]);

  return (
    <div>
      <h2 className="text-3xl font-headline font-bold mb-2 text-primary">Now Showing</h2>
      <p className="text-muted-foreground mb-6">Explore our collection of films. Use the filters to find your next watch.</p>
      <FilterControls
        genres={genres}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedGenre={selectedGenre}
        setSelectedGenre={setSelectedGenre}
      />
      <MovieList movies={filteredMovies} />
    </div>
  );
}

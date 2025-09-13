"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import type { Movie } from "@/lib/data";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import React from "react";

type MovieTableProps = {
  movies: Movie[];
};

const nations: Record<string, string> = {
  "Sci-Fi": "🇺🇸",
  "Adventure": "🇬🇧",
  "Action": "🇨🇳",
  "Thriller": "🇰🇷",
  "Drama": "🇯🇵",
  "Romance": "🇫🇷",
  "Crime": "🇷🇺",
  "Comedy": "🇮🇳",
  "Mystery": "🇪🇸",
  "Fantasy": "🇩🇪",
  "Cyberpunk": "🇹🇼",
  "Western": "🇦🇺",
};


export function MovieTable({ movies }: MovieTableProps) {
    const [randomValues, setRandomValues] = React.useState<number[]>([]);

    React.useEffect(() => {
        setRandomValues(Array.from({ length: movies.length * 3 }, () => Math.random()));
    }, [movies.length]);


  return (
    <div className="bg-card rounded-lg border">
        <div className="p-4 border-b">
            <h3 className="text-lg font-semibold">Information</h3>
        </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[300px]">Information</TableHead>
            <TableHead>Year</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>TMDB</TableHead>
            <TableHead>IMDB</TableHead>
            <TableHead>Format</TableHead>
            <TableHead>Nation</TableHead>
            <TableHead>Update</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {movies.map((movie, index) => {
            const tapValue = movie.status === 'Trailer' ? 'Trailer' : `Tập ${(randomValues[index * 3] * 15).toFixed(0) || 1}`;
            const tmdbValue = randomValues[index * 3 + 1] ? (randomValues[index * 3 + 1] * 200000 + 100000).toFixed(0) : '...';
            const imdbValue = movie.imdbId || (randomValues[index * 3 + 2] ? `tt${(randomValues[index * 3 + 2] * 80000000 + 10000000).toFixed(0)}` : '...');

            return (
            <TableRow key={movie.id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Image
                    src={movie.posterUrl}
                    alt={movie.title}
                    width={40}
                    height={60}
                    className="rounded-md"
                    data-ai-hint={movie.dataAiHint}
                  />
                  <div>
                    <p className="font-medium">{movie.title}</p>
                    <p className="text-xs text-muted-foreground">{movie.subtitle}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Star className="w-3 h-3 text-yellow-400 fill-yellow-400"/>
                        <span>{movie.rating.toFixed(1)}</span>
                    </div>
                  </div>
                </div>
              </TableCell>
              <TableCell>2025</TableCell>
              <TableCell>
                <Badge variant={tapValue === 'Trailer' ? 'outline' : 'secondary'} className={tapValue === 'Trailer' ? "border-yellow-400/50 text-yellow-300" : "bg-primary/20 text-primary hover:bg-primary/30"}>
                  {tapValue}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge variant="outline" className="border-blue-400/50 text-blue-300">
                    tv-{tmdbValue}
                </Badge>
              </TableCell>
              <TableCell>
                 {imdbValue !== 'N/A' ? (
                    <Badge variant="outline" className="border-yellow-400/50 text-yellow-300">
                        {imdbValue}
                    </Badge>
                 ) : 'N/A' }
              </TableCell>
              <TableCell>{movie.format}</TableCell>
              <TableCell>{movie.nation || nations[movie.genres[0]] || "🇺🇳"}</TableCell>
              <TableCell className="text-xs text-muted-foreground">2025-09-13T22:17:09.000Z</TableCell>
            </TableRow>
          )})}
        </TableBody>
      </Table>
    </div>
  );
}

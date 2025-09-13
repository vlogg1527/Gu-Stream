import Image from "next/image";
import { Star } from "lucide-react";
import type { Movie } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type MovieCardProps = {
  movie: Movie;
};

export function MovieCard({ movie }: MovieCardProps) {
  return (
    <Card className="overflow-hidden group transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-1">
      <CardContent className="p-0">
        <div className="relative">
          <Image
            src={movie.posterUrl}
            alt={`Poster for ${movie.title}`}
            width={500}
            height={750}
            className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={movie.dataAiHint}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          <div className="absolute bottom-0 left-0 p-4">
            <h3 className="text-lg font-bold text-white font-headline">
              {movie.title}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <Star className="w-5 h-5 text-accent fill-accent" />
              <span className="text-white font-semibold">{movie.rating.toFixed(1)}</span>
            </div>
          </div>
        </div>
        <div className="p-4 bg-card">
          <div className="flex flex-wrap gap-2">
            {movie.genres.map((genre) => (
              <Badge
                key={genre}
                variant="outline"
                className="text-primary-foreground/70 border-primary/20"
              >
                {genre}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

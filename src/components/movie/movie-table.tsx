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
import { formatDistanceToNow } from 'date-fns';

type MovieTableProps = {
  movies: Movie[];
};

export function MovieTable({ movies }: MovieTableProps) {
  return (
    <div className="bg-card rounded-lg border">
      <div className="p-4 border-b">
        <h3 className="text-lg font-semibold">อัปเดตล่าสุด</h3>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[300px]">ข้อมูล</TableHead>
            <TableHead>ปี</TableHead>
            <TableHead>สถานะ</TableHead>
            <TableHead>ID</TableHead>
            <TableHead>รูปแบบ</TableHead>
            <TableHead>ประเทศ</TableHead>
            <TableHead>อัปเดต</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {movies.map((movie) => (
            <TableRow key={movie.id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Image
                    src={movie.posterUrl}
                    alt={movie.title}
                    width={40}
                    height={60}
                    className="rounded-md object-cover"
                    data-ai-hint={movie.dataAiHint}
                    unoptimized
                  />
                  <div>
                    <p className="font-medium">{movie.title}</p>
                    <p className="text-xs text-muted-foreground">{movie.subtitle}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      {movie.rating > 0 && (
                        <>
                          <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                          <span>{movie.rating.toFixed(1)}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </TableCell>
              <TableCell>{movie.year}</TableCell>
              <TableCell>
                 <Badge variant={movie.status === 'Trailer' ? 'outline' : 'secondary'} className={movie.status === 'Trailer' ? "border-yellow-400/50 text-yellow-300" : "bg-primary/20 text-primary hover:bg-primary/30"}>
                  {movie.status}
                </Badge>
              </TableCell>
              <TableCell>
                 {movie.imdbId && movie.imdbId !== 'N/A' ? (
                    <Badge variant="outline" className="border-blue-400/50 text-blue-300">
                        {movie.imdbId.startsWith('tmdb-') ? movie.imdbId.replace('tmdb-', 'tmdb ') : movie.imdbId}
                    </Badge>
                 ) : null }
              </TableCell>
              <TableCell>{movie.format}</TableCell>
              <TableCell>{movie.nation}</TableCell>
              <TableCell className="text-xs text-muted-foreground">
                {movie.modified ? formatDistanceToNow(new Date(movie.modified), { addSuffix: true }) : 'N/A'}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

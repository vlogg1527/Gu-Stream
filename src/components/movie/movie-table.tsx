"use client";

import Image from "next/image";
import { Star, Calendar, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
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
import { TimeAgo } from "@/components/time-ago";
import { Button } from "../ui/button";

export type PaginationInfo = {
  currentPage: number;
  totalPages: number;
  totalItems: number;
};

type MovieTableProps = {
  movies: Movie[];
  pagination: PaginationInfo;
};

const NationFlag: React.FC<{ nation: string }> = ({ nation }) => {
    const getNationFlag = (nation: string) => {
    switch (nation) {
      case 'Nhật Bản':
        return '🇯🇵';
      case 'Hàn Quốc':
        return '🇰🇷';
       case 'Trung Quốc':
        return '🇨🇳';
      case 'Hồng Kông':
        return '🇭🇰';
      case 'Mỹ':
        return '🇺🇸';
       case 'Philippines':
        return '🇵🇭';
      default:
        return '🌏';
    }
  };

  return <span>{getNationFlag(nation)}</span>;
};


export function MovieTable({ movies, pagination }: MovieTableProps) {
  return (
    <div className="bg-card rounded-lg border">
      <div className="p-4 border-b">
        <h3 className="text-lg font-semibold">Cập nhật mới nhất</h3>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[300px]">Thông tin</TableHead>
            <TableHead>Năm</TableHead>
            <TableHead>Trạng thái</TableHead>
            <TableHead>ID</TableHead>
            <TableHead>Định dạng</TableHead>
            <TableHead>Quốc gia</TableHead>
            <TableHead>Cập nhật</TableHead>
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
                 <Badge variant={movie.status === 'Trailer' ? 'outline' : 'secondary'} className={movie.status === 'Trailer' ? "border-yellow-400/50 text-yellow-300" : "bg-green-600/80 text-white hover:bg-green-600/90"}>
                  {movie.status}
                </Badge>
              </TableCell>
              <TableCell>
                 <div className="flex flex-col gap-1">
                    {movie.tvId && (
                        <Badge variant="outline" className="border-blue-400/50 text-blue-300">
                            {movie.tvId}
                        </Badge>
                    )}
                    {movie.imdbId && (
                        <Badge variant="outline" className="border-yellow-400/50 text-yellow-300">
                           {movie.imdbId.startsWith('tt') ? 'IMDb' : 'TMDb'} {movie.imdbId.replace('tt','')}
                        </Badge>
                    )}
                 </div>
              </TableCell>
              <TableCell>{movie.format}</TableCell>
              <TableCell>
                {movie.nation && <NationFlag nation={movie.nation} />}
              </TableCell>
              <TableCell className="text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3"/>
                    {movie.modified ? <TimeAgo dateString={movie.modified} /> : 'N/A'}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
       <div className="p-4 border-t flex justify-between items-center text-sm">
        <p className="text-muted-foreground">
          Trang {pagination.currentPage} / {pagination.totalPages} | Tổng {pagination.totalItems.toLocaleString()} kết quả
        </p>
        <div className="flex items-center gap-1">
          <Button variant="outline" size="icon" className="h-8 w-8">
            <ChevronsLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" className="h-8 w-8">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" className="h-8 w-8 px-3">1</Button>
          <Button variant="ghost" className="h-8 w-8 px-3">2</Button>
          <Button variant="ghost" className="h-8 w-8 px-3">3</Button>
          <Button variant="outline" size="icon" className="h-8 w-8">
            <ChevronRight className="h-4 w-4" />
          </Button>
           <Button variant="outline" size="icon" className="h-8 w-8">
            <ChevronsRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

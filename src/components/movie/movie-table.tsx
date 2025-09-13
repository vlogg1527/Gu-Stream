"use client";

import Image from "next/image";
import { Star, Calendar } from "lucide-react";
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
import { PaginationControls } from "./pagination-controls";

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
      case 'ญี่ปุ่น':
        return '🇯🇵';
      case 'เกาหลีใต้':
        return '🇰🇷';
       case 'จีน':
        return '🇨🇳';
      case 'ฮ่องกง':
        return '🇭🇰';
      case 'สหรัฐอเมริกา':
        return '🇺🇸';
       case 'ฟิลิปปินส์':
        return '🇵🇭';
      // Fallback for original vietnamese names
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
        <h3 className="text-lg font-semibold">อัพเดทล่าสุด</h3>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[400px]">ข้อมูล</TableHead>
            <TableHead>ปี</TableHead>
            <TableHead>รูปแบบ</TableHead>
            <TableHead>อัพเดท</TableHead>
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
              <TableCell>{movie.format}</TableCell>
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
          หน้า {pagination.currentPage} / {pagination.totalPages} | ทั้งหมด {pagination.totalItems.toLocaleString()} รายการ
        </p>
        <PaginationControls 
            currentPage={pagination.currentPage} 
            totalPages={pagination.totalPages} 
        />
      </div>
    </div>
  );
}

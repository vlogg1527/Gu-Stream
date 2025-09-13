"use client";

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";

type PaginationControlsProps = {
    currentPage: number;
    totalPages: number;
};

export function PaginationControls({ currentPage, totalPages }: PaginationControlsProps) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const createPageURL = (pageNumber: number | string) => {
        const params = new URLSearchParams(searchParams);
        params.set('page', pageNumber.toString());
        return `${pathname}?${params.toString()}`;
    };

    const handlePageChange = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            router.push(createPageURL(page));
        }
    };
    
    const renderPageNumbers = () => {
        const pages = [];
        const pageLimit = 3;
        let startPage = Math.max(1, currentPage - 1);
        let endPage = Math.min(totalPages, currentPage + 1);

        if (currentPage <= 2) {
            startPage = 1;
            endPage = Math.min(totalPages, pageLimit);
        } else if (currentPage >= totalPages -1) {
            startPage = Math.max(1, totalPages - pageLimit + 1);
            endPage = totalPages;
        }

        if (startPage > 1) {
            pages.push(<Button key={1} variant="ghost" className="h-8 w-8 px-3" onClick={() => handlePageChange(1)}>1</Button>);
            if (startPage > 2) {
                 pages.push(<span key="start-ellipsis" className="px-2">...</span>);
            }
        }
        
        for (let i = startPage; i <= endPage; i++) {
            pages.push(
                <Button 
                    key={i} 
                    variant={i === currentPage ? 'outline' : 'ghost'} 
                    className="h-8 w-8 px-3"
                    onClick={() => handlePageChange(i)}
                >
                    {i}
                </Button>
            );
        }
        
         if (endPage < totalPages) {
            if (endPage < totalPages - 1) {
                pages.push(<span key="end-ellipsis" className='px-2'>...</span>);
            }
            pages.push(<Button key={totalPages} variant="ghost" className="h-8 w-8 px-3" onClick={() => handlePageChange(totalPages)}>{totalPages}</Button>);
        }


        return pages;
    }


    return (
        <div className="flex items-center gap-1">
            <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handlePageChange(1)} disabled={currentPage === 1}>
                <ChevronsLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}>
                <ChevronLeft className="h-4 w-4" />
            </Button>
            
            {renderPageNumbers()}

            <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages}>
                <ChevronRight className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handlePageChange(totalPages)} disabled={currentPage === totalPages}>
                <ChevronsRight className="h-4 w-4" />
            </Button>
        </div>
    );
}

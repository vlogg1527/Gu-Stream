import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";

export function MovieTableSkeleton() {
    const tableRows = Array.from({ length: 10 }, (_, i) => i);
    
    return (
        <div className="bg-card rounded-lg border">
        <div className="p-4 border-b">
            <Skeleton className="h-7 w-40" />
        </div>
        <Table>
            <TableHeader>
            <TableRow>
                <TableHead className="w-[400px]">ข้อมูล</TableHead>
                <TableHead>ปี</TableHead>
                <TableHead>เสียง</TableHead>
                <TableHead>ตอน</TableHead>
                <TableHead>รูปแบบ</TableHead>
                <TableHead>อัพเดท</TableHead>
            </TableRow>
            </TableHeader>
            <TableBody>
            {tableRows.map((row) => (
                <TableRow key={row}>
                <TableCell>
                    <div className="flex items-center gap-3">
                    <Skeleton className="h-[60px] w-[40px] rounded-md" />
                    <div>
                        <Skeleton className="h-4 w-48 mb-2" />
                        <Skeleton className="h-3 w-32" />
                    </div>
                    </div>
                </TableCell>
                <TableCell><Skeleton className="h-4 w-12" /></TableCell>
                <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                <TableCell><Skeleton className="h-4 w-16" /></TableCell>
                <TableCell><Skeleton className="h-4 w-32" /></TableCell>
                </TableRow>
            ))}
            </TableBody>
        </Table>
        <div className="p-4 border-t flex justify-between items-center text-sm">
            <Skeleton className="h-5 w-48" />
            <div className="flex items-center gap-1">
                <Skeleton className="h-8 w-8" />
                <Skeleton className="h-8 w-8" />
                <Skeleton className="h-8 w-8" />
                <Skeleton className="h-8 w-8" />
                <Skeleton className="h-8 w-8" />
                <Skeleton className="h-8 w-8" />
            </div>
        </div>
        </div>
    );
}

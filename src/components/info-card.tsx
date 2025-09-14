import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import React from "react";

type InfoCardProps = {
  children?: React.ReactNode;
  className?: string;
};

export function InfoCard({ children, className }: InfoCardProps) {
  return (
    <Card className={cn("bg-card/95 backdrop-blur-sm shadow-lg rounded-2xl flex flex-col justify-between", className)}>
      {children}
    </Card>
  );
}

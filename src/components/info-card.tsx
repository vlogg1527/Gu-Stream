import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { LucideProps } from "lucide-react";
import React from "react";

type InfoCardProps = {
  icon: React.ReactElement<LucideProps>;
  iconClassName?: string;
  title: string;
  titleClassName?: string;
  heading: string;
  description: string;
  children?: React.ReactNode;
  className?: string;
};

export function InfoCard({ icon, iconClassName, title, titleClassName, heading, description, children, className }: InfoCardProps) {
  return (
    <Card className={cn("bg-card/70 backdrop-blur-sm", className)}>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className={cn("text-sm font-medium flex items-center gap-2 text-muted-foreground", titleClassName)}>
          {React.cloneElement(icon, { className: cn("w-5 h-5", iconClassName)})}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{heading}</div>
        <p className="text-xs text-muted-foreground">{description}</p>
        {children}
      </CardContent>
    </Card>
  );
}

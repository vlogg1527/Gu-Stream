import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type InfoCardProps = {
  icon: React.ReactNode;
  title: string;
  heading: string;
  description: string;
  children?: React.ReactNode;
};

export function InfoCard({ icon, title, heading, description, children }: InfoCardProps) {
  return (
    <Card className="bg-card/70 backdrop-blur-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium flex items-center gap-2 text-muted-foreground">
          {icon} {title}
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

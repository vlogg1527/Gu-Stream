import { Film } from "lucide-react";
import { RecommendationDialog } from "../movie/recommendation-dialog";

export default function Header() {
  return (
    <header className="border-b border-white/10">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Film className="w-8 h-8 text-primary" />
          <h1 className="text-2xl font-bold font-headline text-primary-foreground tracking-tight">
            Movie Glimpse
          </h1>
        </div>
        <RecommendationDialog />
      </div>
    </header>
  );
}

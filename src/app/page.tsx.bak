import Header from "@/components/layout/header";
import { movies } from "@/lib/data";
import { InfoCard } from "@/components/info-card";
import { Cpu, Film, Zap, HandCoins } from "lucide-react";
import { MovieTable } from "@/components/movie/movie-table";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <InfoCard
            icon={<Film className="w-6 h-6 text-primary" />}
            title="OPHIM"
            heading="Huge movie library"
            description="Continuous updates from new blockbusters to classic series"
          >
            <div className="flex items-center gap-6 text-sm text-muted-foreground mt-4">
              <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-blue-400"></span>Today: 59</div>
              <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-400"></span>Total: 30,751</div>
            </div>
          </InfoCard>

          <InfoCard
            icon={<Zap className="w-6 h-6 text-accent" />}
            title="FAST STREAMING"
            heading="Smooth viewing - No lag"
            description="Large bandwidth CDN infrastructure, ensuring fast and stable transmission speed"
          >
            <div className="flex items-center gap-6 text-sm text-muted-foreground mt-4">
               <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-400"></span>99.9% Uptime</div>
               <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-400"></span>100+ Gbps</div>
               <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-purple-400"></span>~30ms Ping</div>
            </div>
          </InfoCard>

          <InfoCard
            icon={<Cpu className="w-6 h-6 text-blue-400" />}
            title="CMS & API"
            heading="Maximum savings for Developers"
            description="No server, no storage worries - Easy API integration"
          >
            <div className="flex items-center gap-4 text-sm mt-4">
              <span className="bg-purple-600/20 text-purple-300 px-3 py-1 rounded-sm">API RESTful</span>
              <span className="bg-green-600/20 text-green-300 px-3 py-1 rounded-sm">CMS Open Source</span>
            </div>
          </InfoCard>

          <InfoCard
            icon={<HandCoins className="w-6 h-6 text-yellow-400" />}
            title="100% Free"
            heading="No royalties, no limits"
            description="No strings attached • Free to use • Supportive community"
          >
             <div className="flex items-center gap-4 text-sm mt-4">
              <span className="bg-green-600/20 text-green-300 px-3 py-1 rounded-sm">FREE</span>
              <span>No strings attached</span>
              <span>•</span>
              <span>Free to use</span>
              <span>•</span>
              <span>Supportive community</span>
            </div>
          </InfoCard>
        </div>
        
        <MovieTable movies={movies} />
      </main>
    </div>
  );
}

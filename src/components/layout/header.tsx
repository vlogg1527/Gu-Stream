import { Film, Clapperboard, Send, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ChevronDown } from "lucide-react";
import { NavMenu, type MenuItem } from "./nav-menu";

async function getMenuData(slug: string): Promise<MenuItem[]> {
    try {
        const res = await fetch(`https://cf.minzutv.com/api/menus/${slug}`);
        if (!res.ok) return [];
        const data = await res.json();
        return data.items as MenuItem[];
    } catch (error) {
        console.error(`Failed to fetch menu data for ${slug}:`, error);
        return [];
    }
}

export default async function Header() {
  const categoryItems = await getMenuData('category');
  const movieItems = await getMenuData('movie');
  const seriesItems = await getMenuData('series');

  return (
    <header className="border-b border-border">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Clapperboard className="w-8 h-8 text-primary" />
            <h1 className="text-2xl font-bold text-white">
              Gu<span className="text-primary">-Stream</span>
            </h1>
          </div>
          <nav className="hidden md:flex items-center gap-1 text-sm">
             <NavMenu title="หมวดหมู่" items={categoryItems} />
             <NavMenu title="หนัง" items={movieItems} />
             <NavMenu title="ซีรี่ส์" items={seriesItems} />
          </nav>
        </div>
        <div className="flex items-center gap-3">
            <div className="relative hidden sm:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="ค้นหา..." className="bg-card border-border w-48 pl-9 h-9" />
                 <div className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-muted-foreground border border-border rounded-sm px-1.5 py-0.5">⌘K</div>
            </div>
          <Button variant="ghost" size="icon" className="text-neutral-300 hover:text-white">
            <Send className="w-5 h-5" />
          </Button>
          <Button>
            <Film className="w-4 h-4 mr-2" />
            ขอหนัง
          </Button>
           <Avatar className="h-8 w-8">
                <AvatarImage src="https://i.pravatar.cc/150?u=a042581f4e29026704d" />
                <AvatarFallback>U</AvatarFallback>
            </Avatar>
        </div>
      </div>
    </header>
  );
}

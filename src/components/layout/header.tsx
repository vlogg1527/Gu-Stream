import { Film, Clapperboard, Send, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { NavMenu } from "./nav-menu";
import type { MenuItem } from "./nav-menu";

async function getMenuData(slug: string): Promise<MenuItem[]> {
    try {
        const res = await fetch(`https://cf.minzutv.com/api/${slug}`, {
            next: { revalidate: 3600 } // Revalidate every hour
        });
        if (!res.ok) {
            console.error(`Error fetching ${slug}: HTTP status ${res.status}`);
            return [];
        }
        
        let data;
        try {
            data = await res.json();
        } catch (error) {
            console.error(`Error parsing JSON for ${slug}:`, error);
            return []; // Return empty array if JSON parsing fails
        }
        
        let items: any[] = [];

        if (Array.isArray(data)) {
            items = data;
        } else if (data && typeof data === 'object' && !Array.isArray(data)) {
            // If data is an object, check for an 'items' property which should be an array
            if (Array.isArray(data.items)) {
                items = data.items;
            } else if (Object.keys(data).length === 0) {
                 // It's an empty object `{}`, which is a valid but empty response.
                 return [];
            }
            // In other cases where it's an object but not in the expected format, we'll fall through and return an empty array.
        }
        
        // Final check to ensure items is an array before mapping
        if (!Array.isArray(items)) {
            console.error(`Error fetching ${slug}: Processed data is not an array.`, data);
            return [];
        }

        if (slug === 'types') {
             return items.map((item: any) => ({
                id: item.id,
                name: item.name,
                slug: item.slug
            }));
        }

        return items.map((item: any) => ({
            id: item._id,
            name: item.name,
            slug: item.slug
        }));
    } catch (error) {
        console.error(`Error fetching ${slug}:`, error);
        return [];
    }
}


export default async function Header() {
  const categories = await getMenuData("categories");
  const types = await getMenuData("types");
  
  const singleMovies = types.filter(t => t.slug.includes('phim-le'));
  const seriesMovies = types.filter(t => t.slug.includes('phim-bo'));

  return (
    <header className="border-b border-border">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Clapperboard className="w-8 h-8 text-primary" />
            <h1 className="text-2xl font-bold text-white">
              Phim<span className="text-primary">.Live</span>
            </h1>
          </div>
          <nav className="hidden md:flex items-center gap-1 text-sm">
            <NavMenu title="Danh mục" items={categories} />
            <NavMenu title="Phim lẻ" items={singleMovies} />
            <NavMenu title="Phim bộ" items={seriesMovies} />
          </nav>
        </div>
        <div className="flex items-center gap-3">
            <div className="relative hidden sm:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Tìm kiếm..." className="bg-card border-border w-48 pl-9 h-9" />
                 <div className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-muted-foreground border border-border rounded-sm px-1.5 py-0.5">⌘K</div>
            </div>
          <Button variant="ghost" size="icon" className="text-neutral-300 hover:text-white">
            <Send className="w-5 h-5" />
          </Button>
          <Button>
            <Film className="w-4 h-4 mr-2" />
            Yêu cầu phim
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

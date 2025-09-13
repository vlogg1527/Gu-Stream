import { Film, Clapperboard, Send, Search, Star, ChevronDown, CircleUser } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function Header() {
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
          <nav className="hidden md:flex items-center gap-4 text-sm">
            <Button variant="ghost" className="text-neutral-300 hover:text-white">
              Danh mục <ChevronDown className="w-4 h-4 ml-1" />
            </Button>
            <Button variant="ghost" className="text-neutral-300 hover:text-white">
              Quốc gia <ChevronDown className="w-4 h-4 ml-1" />
            </Button>
            <Button variant="ghost" className="text-neutral-300 hover:text-white">
              Phim lẻ <ChevronDown className="w-4 h-4 ml-1" />
            </Button>
             <Button variant="ghost" className="text-neutral-300 hover:text-white">
              Phim bộ <ChevronDown className="w-4 h-4 ml-1" />
            </Button>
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

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

export type MenuItem = {
    id: string;
    name: string;
    slug: string;
}

type NavMenuProps = {
    title: string;
    items: MenuItem[];
}

export function NavMenu({ title, items }: NavMenuProps) {
    if (!items || items.length === 0) {
        return (
             <Button variant="ghost" className="text-neutral-300 hover:text-white">
              {title} <ChevronDown className="w-4 h-4 ml-1" />
            </Button>
        );
    }
    
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="text-neutral-300 hover:text-white">
                    {title} <ChevronDown className="w-4 h-4 ml-1" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 grid grid-cols-2 gap-1">
                {items.map((item) => (
                    <DropdownMenuItem key={item.id}>
                        {item.name}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTheme } from "@/hooks/use-theme";
import { ThemeName, themes } from "@/lib/themes";
import { MoonIcon, PaletteIcon, SunIcon } from "lucide-react";

export function ThemeSwitcher() {
  const { theme, changeTheme } = useTheme();

  // Get the icon based on the current theme
  const getThemeIcon = () => {
    switch(theme.name) {
      case 'dark':
        return <MoonIcon className="h-5 w-5" />;
      case 'rose-pine':
        return <PaletteIcon className="h-5 w-5" />;
      case 'evangelion':
        return <SunIcon className="h-5 w-5" />;
      default:
        return <SunIcon className="h-5 w-5" />;
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon">
          {getThemeIcon()}
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {themes.map((t) => (
          <DropdownMenuItem
            key={t.name}
            onClick={() => changeTheme(t.name as ThemeName)}
            className={theme.name === t.name ? "bg-accent" : ""}
          >
            {t.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
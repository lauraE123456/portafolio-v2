import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { cn } from "../lib/utils";
import { useState } from "react";

const colors = [
  { name: "purple", value: "bg-purple-500" },
  { name: "blue", value: "bg-blue-500" },
  { name: "green", value: "bg-green-500" },
  { name: "orange", value: "bg-orange-500" },
] as const;

export const Navbar = () => {
  const { theme, toggleTheme, accent, setAccent } = useTheme();
  const [isColorPickerOpen, setIsColorPickerOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav transition-all duration-300">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="text-xl font-bold tracking-tight">
          Portafolio<span className="text-primary">.</span>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          {/* Color Picker */}
          <div className="relative group">
            <button
              onClick={() => setIsColorPickerOpen(!isColorPickerOpen)}
              className="p-2 rounded-full hover:bg-secondary transition-colors"
              aria-label="Change Accent Color">
              <div
                className={cn("w-5 h-5 rounded-full", {
                  "bg-purple-600": accent === "purple",
                  "bg-blue-600": accent === "blue",
                  "bg-green-600": accent === "green",
                  "bg-orange-600": accent === "orange",
                })}
              />
            </button>

            {/* Color Dropdown */}
            <div
              className={cn(
                "absolute right-0 top-full mt-2 p-2 rounded-lg border border-border bg-popover shadow-lg flex flex-col gap-2 transition-all duration-200 origin-top-right",
                isColorPickerOpen
                  ? "scale-100 opacity-100 visible"
                  : "scale-95 opacity-0 invisible"
              )}>
              {colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => {
                    setAccent(color.name);
                    setIsColorPickerOpen(false);
                  }}
                  className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-muted transition-colors whitespace-nowrap">
                  <div className={cn("w-4 h-4 rounded-full", color.value)} />
                  <span className="capitalize text-sm">{color.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-secondary transition-colors text-foreground"
            aria-label="Toggle Theme">
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const next = resolvedTheme === "dark" ? "light" : "dark";

  return (
    <Button
      variant="ghost"
      size="icon"
      className="h-11 w-11 rounded-full"
      onClick={() => setTheme(next)}
      aria-label={`Switch to ${next} theme`}
    >
      {/* CSS picks the icon, so it is right on the first paint. */}
      <Sun className="hidden h-[1.15rem] w-[1.15rem] dark:block" />
      <Moon className="h-[1.15rem] w-[1.15rem] dark:hidden" />
    </Button>
  );
};

export default ThemeToggle;

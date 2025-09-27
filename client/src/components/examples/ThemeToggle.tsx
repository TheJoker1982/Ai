import { ThemeToggle } from '../ThemeToggle';
import { ThemeProvider } from '../ThemeProvider';

export default function ThemeToggleExample() {
  return (
    <ThemeProvider>
      <div className="flex items-center justify-center p-8 gap-4">
        <span className="text-sm">Theme Toggle:</span>
        <ThemeToggle />
      </div>
    </ThemeProvider>
  );
}

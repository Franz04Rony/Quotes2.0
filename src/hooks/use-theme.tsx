import { useEffect, useState } from 'react';
import { Theme, ThemeName, themes } from '@/lib/themes';

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(themes[0]);

  // Initialize theme from localStorage if available
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as ThemeName;
    if (savedTheme) {
      const foundTheme = themes.find((t) => t.name === savedTheme);
      if (foundTheme) {
        setTheme(foundTheme);
      }
    }
  }, []);

  // Update document when theme changes
  useEffect(() => {
    // Remove all theme classes
    themes.forEach((t) => {
      document.documentElement.classList.remove(t.className);
    });
    
    // Add the new theme class
    document.documentElement.classList.add(theme.className);
    
    // Save to localStorage
    localStorage.setItem('theme', theme.name);
  }, [theme]);

  // Function to change the theme
  const changeTheme = (themeName: ThemeName) => {
    const newTheme = themes.find((t) => t.name === themeName);
    if (newTheme) {
      setTheme(newTheme);
    }
  };

  return { theme, changeTheme };
}
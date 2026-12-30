import { useLayoutEffect, useState } from 'react';

const storageKey = 'chaoswon-theme';

function readDarkMode() {
  try {
    return localStorage.getItem(storageKey) === 'dark';
  } catch {
    return false;
  }
}

export function useTheme() {
  const [isDark, setDark] = useState(readDarkMode);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
    return () => {
      delete document.documentElement.dataset.theme;
    };
  }, [isDark]);

  function toggleTheme() {
    setDark(!isDark);
    try {
      localStorage.setItem(storageKey, isDark ? 'light' : 'dark');
    } catch {
      // The current page can still switch themes when storage is disabled.
    }
  }

  return { isDark, toggleTheme };
}

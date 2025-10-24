import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [mode, setMode] = useState('light');

  // Check for saved theme preference or default to light mode
  useEffect(() => {
    const savedMode = localStorage.getItem('themeMode');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedMode) {
      setMode(savedMode);
    } else if (systemPrefersDark) {
      setMode('dark');
    }
  }, []);

  // Update the theme when mode changes
  useEffect(() => {
    // Apply theme to body
    document.body.className = `${mode}-mode`;
    
    // Also update the data-theme attribute for Material UI
    document.documentElement.setAttribute('data-theme', mode);
    
    // Save preference to localStorage
    localStorage.setItem('themeMode', mode);
    
    // Apply theme styles immediately
    if (mode === 'dark') {
      document.body.style.backgroundColor = '#121212';
    } else {
      document.body.style.backgroundColor = '#f9f9f9';
    }
  }, [mode]);

  const toggleTheme = () => {
    setMode(prevMode => prevMode === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
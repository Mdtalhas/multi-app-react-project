import React, { useState } from 'react';
import BookFinder from './apps/BookFinder';
import WeatherNow from './apps/WeatherNow';
import RecipeIdeas from './apps/RecipeIdeas';
import EarthquakeVisualizer from './apps/EarthquakeVisualizer';

const NAV_ITEMS = [
  { id: 'book', label: 'Book Finder' },
  { id: 'weather', label: 'Weather Now' },
  { id: 'recipe', label: 'Recipe Ideas' },
  { id: 'quake', label: 'Earthquake Visualizer' },
];

export default function App() {
  const [selectedApp, setSelectedApp] = useState('book');

  // CSS variables for theme colors
  const theme = {
    primary: '#4f46e5', // Indigo-600
    primaryLight: '#6366f1', // Indigo-500
    background: '#f9fafb', // Gray-50
    textPrimary: '#111827', // Gray-900
    textSecondary: '#6b7280', // Gray-500
    navBackground: '#ffffff',
    navShadow: 'rgba(0, 0, 0, 0.1)',
  };

  return (
    <div
      style={{
        fontFamily:
          "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        backgroundColor: theme.background,
        minHeight: '100vh',
        color: theme.textPrimary,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Navbar */}
      <nav
        style={{
          backgroundColor: theme.navBackground,
          boxShadow: `0 2px 8px ${theme.navShadow}`,
          padding: '0.75rem 1.5rem',
          display: 'flex',
          justifyContent: 'center',
          gap: 24,
          flexWrap: 'wrap',
          position: 'sticky',
          top: 0,
          zIndex: 1000,
        }}
      >
        {NAV_ITEMS.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => setSelectedApp(id)}
            style={{
              background: 'none',
              border: 'none',
              padding: '0.5rem 1rem',
              fontSize: 16,
              fontWeight: selectedApp === id ? '700' : '500',
              color: selectedApp === id ? theme.primary : theme.textSecondary,
              borderBottom: selectedApp === id ? `3px solid ${theme.primary}` : '3px solid transparent',
              cursor: 'pointer',
              transition: 'color 0.3s, border-bottom-color 0.3s',
            }}
            aria-current={selectedApp === id ? 'page' : undefined}
          >
            {label}
          </button>
        ))}
      </nav>

      {/* Content */}
      <main
        style={{
          flexGrow: 1,
          padding: '2rem 1rem',
          maxWidth: 960,
          margin: '0 auto',
          width: '100%',
          boxSizing: 'border-box',
        }}
      >
        {selectedApp === 'book' && <BookFinder />}
        {selectedApp === 'weather' && <WeatherNow />}
        {selectedApp === 'recipe' && <RecipeIdeas />}
        {selectedApp === 'quake' && <EarthquakeVisualizer />}
      </main>

      {/* Footer */}
      <footer
        style={{
          textAlign: 'center',
          padding: '1rem',
          fontSize: 14,
          color: theme.textSecondary,
          borderTop: `1px solid #e5e7eb`,
          backgroundColor: theme.navBackground,
        }}
      >
        &copy; {new Date().getFullYear()} Multi-App Project. Built with React.
      </footer>
    </div>
  );
}

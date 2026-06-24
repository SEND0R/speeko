/**
 * @file Header.jsx
 * @description Top header bar with app title and theme toggle.
 */
import React from 'react';
import { ThemeToggle } from './ThemeToggle';

export const Header = () => {
  return (
    <header
      className="h-[56px] px-4 flex items-center justify-between"
      style={{ borderBottom: '1px solid var(--border)' }}
    >
      <div className="flex items-center gap-2">
        <h1
          className="text-2xl font-bold"
          style={{ color: 'var(--primary)' }}
        >
          Speeko
        </h1>
      </div>
      <ThemeToggle />
    </header>
  );
};

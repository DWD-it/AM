"use client";

import { createContext, useContext } from 'react';

/* ============================================
   THEME CONTEXT — Light / Dark Mode Shim
   ============================================ */
export const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext) || { isDark: true, toggleTheme: () => {} };

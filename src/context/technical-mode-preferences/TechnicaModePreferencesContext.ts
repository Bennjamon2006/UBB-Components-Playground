import { createContext } from "react";

interface TechnicalModePreferencesState {
  darkMode: boolean;
  toggleDarkMode: () => void;
  minimap: boolean;
  toggleMinimap: () => void;
  wordWrap: boolean;
  toggleWordWrap: () => void;
  selectedStylesheets: string[];
  addStylesheet: (stylesheet: string) => void;
  removeStylesheet: (stylesheet: string) => void;
}

const TechnicalModePreferencesContext =
  createContext<TechnicalModePreferencesState>({
    darkMode: false,
    toggleDarkMode: () => {},
    minimap: true,
    toggleMinimap: () => {},
    wordWrap: true,
    toggleWordWrap: () => {},
    selectedStylesheets: [],
    addStylesheet: () => {},
    removeStylesheet: () => {},
  });

export default TechnicalModePreferencesContext;

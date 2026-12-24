import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import TechnicalModePreferencesContext from "./TechnicaModePreferencesContext";
import { useStorage } from "../../hooks/useStorage";

interface TechnicaModePreferencesProviderProps {
  children: ReactNode;
}

type TechnicalModePreferences = {
  darkMode: boolean;
  minimap: boolean;
  wordWrap: boolean;
  selectedStylesheets: string[];
};

const validateTechnicalModePreferences = (
  value: unknown,
): value is TechnicalModePreferences => {
  if (
    typeof value === "object" &&
    value !== null &&
    "darkMode" in value &&
    "minimap" in value &&
    "wordWrap" in value &&
    "selectedStylesheets" in value
  ) {
    const { darkMode, minimap, wordWrap, selectedStylesheets } = value;

    return (
      typeof darkMode === "boolean" &&
      typeof minimap === "boolean" &&
      typeof wordWrap === "boolean" &&
      Array.isArray(selectedStylesheets) &&
      selectedStylesheets.every((item) => typeof item === "string")
    );
  }

  return false;
};

export default function TechnicaModePreferencesProvider({
  children,
}: TechnicaModePreferencesProviderProps) {
  const [darkMode, setDarkMode] = useState(false);
  const [minimap, setMinimap] = useState(true);
  const [wordWrap, setWordWrap] = useState(true);
  const [selectedStylesheets, setSelectedStylesheets] = useState<string[]>([]);

  useStorage(
    "technicalModePreferences",
    { darkMode, minimap, wordWrap, selectedStylesheets },
    (value) => {
      setDarkMode(value.darkMode);
      setMinimap(value.minimap);
      setWordWrap(value.wordWrap);
      setSelectedStylesheets(value.selectedStylesheets);
    },
    validateTechnicalModePreferences,
  );

  const addStylesheet = (stylesheet: string) => {
    setSelectedStylesheets((current) =>
      current.includes(stylesheet) ? current : [...current, stylesheet],
    );
  };

  const removeStylesheet = (stylesheet: string) => {
    setSelectedStylesheets((current) =>
      current.filter((item) => item !== stylesheet),
    );
  };

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <TechnicalModePreferencesContext.Provider
      value={{
        darkMode,
        toggleDarkMode: () => setDarkMode((current) => !current),
        minimap,
        toggleMinimap: () => setMinimap((current) => !current),
        wordWrap,
        toggleWordWrap: () => setWordWrap((current) => !current),
        selectedStylesheets,
        addStylesheet,
        removeStylesheet,
      }}
    >
      {children}
    </TechnicalModePreferencesContext.Provider>
  );
}

import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import TechnicalModePreferencesContext from "./TechnicaModePreferencesContext";

interface TechnicaModePreferencesProviderProps {
  children: ReactNode;
}

export default function TechnicaModePreferencesProvider({
  children,
}: TechnicaModePreferencesProviderProps) {
  const [darkMode, setDarkMode] = useState(false);
  const [minimap, setMinimap] = useState(true);
  const [wordWrap, setWordWrap] = useState(true);
  const [selectedStylesheets, setSelectedStylesheets] = useState<string[]>([]);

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

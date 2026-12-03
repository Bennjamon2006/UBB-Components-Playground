import { useState } from "react";
import TechnicalModeContext from "./TechnicalModeContext";

interface TechnicalModeProviderProps {
  children: React.ReactNode;
}

export default function TechnicalModeProvider({
  children,
}: TechnicalModeProviderProps) {
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  const togglePreferences = () => {
    setPreferencesOpen((prev) => !prev);
  };

  return (
    <TechnicalModeContext.Provider
      value={{ preferencesOpen, togglePreferences }}
    >
      {children}
    </TechnicalModeContext.Provider>
  );
}

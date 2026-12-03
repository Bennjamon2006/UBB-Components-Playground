import { createContext } from "react";

interface TechnicalModeContext {
  preferencesOpen: boolean;
  togglePreferences: () => void;
}

const TechnicalModeContext = createContext<TechnicalModeContext>({
  preferencesOpen: false,
  togglePreferences: () => {},
});

export default TechnicalModeContext;

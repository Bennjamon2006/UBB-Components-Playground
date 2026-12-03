import { useState } from "react";
import TechnicalModeContext from "./TechnicalModeContext";
import type { EditorsPanelState } from "../../components/technical-mode/editors-panel";

interface TechnicalModeProviderProps {
  children: React.ReactNode;
}

export default function TechnicalModeProvider({
  children,
}: TechnicalModeProviderProps) {
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const [editorsContent, setEditorsContent] = useState<EditorsPanelState>({
    html: "",
    css: "",
    js: "",
  });

  const togglePreferences = () => {
    setPreferencesOpen((prev) => !prev);
  };

  const updateEditorsContent = (
    key: keyof EditorsPanelState,
    value: string,
  ) => {
    setEditorsContent((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <TechnicalModeContext.Provider
      value={{
        preferencesOpen,
        togglePreferences,
        editorsContent,
        updateEditorsContent,
      }}
    >
      {children}
    </TechnicalModeContext.Provider>
  );
}

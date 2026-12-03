import { createContext } from "react";
import type { EditorsPanelState } from "../../components/technical-mode/editors-panel";

interface TechnicalModeContext {
  preferencesOpen: boolean;
  togglePreferences: () => void;
  editorsContent: EditorsPanelState;
  updateEditorsContent: (key: keyof EditorsPanelState, value: string) => void;
}

const TechnicalModeContext = createContext<TechnicalModeContext>({
  preferencesOpen: false,
  togglePreferences: () => {},
  editorsContent: {
    html: "",
    css: "",
    js: "",
  },
  updateEditorsContent: () => {},
});

export default TechnicalModeContext;

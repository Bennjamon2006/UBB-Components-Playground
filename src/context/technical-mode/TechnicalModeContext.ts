import { createContext } from "react";
import type { EditorsPanelState } from "../../components/technical-mode/editors-panel";

interface TechnicalModeState {
  preferencesOpen: boolean;
  togglePreferences: () => void;
  editorsContent: EditorsPanelState;
  updateEditorsContent: (key: keyof EditorsPanelState, value: string) => void;
}

const TechnicalModeContext = createContext<TechnicalModeState>({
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

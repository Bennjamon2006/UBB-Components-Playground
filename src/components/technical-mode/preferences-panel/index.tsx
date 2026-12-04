import { useContext } from "react";
import TechnicalModeContext from "../../../context/technical-mode/TechnicalModeContext";

import "../../../styles/preferences-panel.css";
import GeneralPreferences from "./GeneralPreferences";
import StylesheetSelector from "./StylesheetSelector";

export default function PreferencesPanel() {
  const { togglePreferences, preferencesOpen } =
    useContext(TechnicalModeContext);

  if (!preferencesOpen) {
    return null;
  }

  const handleClose = () => {
    togglePreferences();
  };

  return (
    <aside className="preferences-panel">
      <header className="preferences-header">
        <h2>Preferencias</h2>
        <button
          className="preferences-close"
          aria-label="Cerrar"
          onClick={handleClose}
        >
          &times;
        </button>
      </header>

      <GeneralPreferences />
      <StylesheetSelector />
    </aside>
  );
}

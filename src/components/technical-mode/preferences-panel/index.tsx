import { useContext } from "react";
import TechnicalModeContext from "../../../context/technical-mode/TechnicalModeContext";
import TechnicalModePreferencesContext from "../../../context/technical-mode-preferences/TechnicaModePreferencesContext";

import "../../../styles/preferences-panel.css";

export default function PreferencesPanel() {
  const { togglePreferences, preferencesOpen } =
    useContext(TechnicalModeContext);
  const {
    darkMode,
    toggleDarkMode,
    minimap,
    toggleMinimap,
    wordWrap,
    toggleWordWrap,
  } = useContext(TechnicalModePreferencesContext);

  if (!preferencesOpen) {
    return null;
  }

  const handleClose = () => {
    togglePreferences();
  };

  const handleDarkModeChange = () => {
    toggleDarkMode();
  };

  const handleMinimapChange = () => {
    toggleMinimap();
  };

  const handleWordWrapChange = () => {
    toggleWordWrap();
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

      <div className="preferences-content">
        <section className="preferences-section">
          <h3>Editor</h3>

          <div className="preference-item">
            <label htmlFor="editor-theme">Tema oscuro</label>
            <input
              id="editor-theme"
              type="checkbox"
              onChange={handleDarkModeChange}
              defaultChecked={darkMode}
            />
          </div>

          <div className="preference-item">
            <label htmlFor="editor-minimap">Minimapa</label>
            <input
              id="editor-minimap"
              type="checkbox"
              onChange={handleMinimapChange}
              defaultChecked={minimap}
            />
          </div>

          <div className="preference-item">
            <label htmlFor="editor-word-wrap">Ajuste de línea</label>
            <input
              id="editor-word-wrap"
              type="checkbox"
              onChange={handleWordWrapChange}
              defaultChecked={wordWrap}
            />
          </div>
        </section>

        <section className="preferences-section">
          <h3>Hojas de estilos UBB</h3>

          <div className="preference-item">
            <label htmlFor="style-buttons">Buttons</label>
            <input id="style-buttons" type="checkbox" defaultChecked />
          </div>

          <div className="preference-item">
            <label htmlFor="style-modals">Modals</label>
            <input id="style-modals" type="checkbox" defaultChecked />
          </div>
        </section>
      </div>
    </aside>
  );
}

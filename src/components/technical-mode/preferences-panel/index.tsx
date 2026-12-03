import { useContext } from "react";
import TechnicalModeContext from "../../../context/technical-mode/TechnicalModeContext";

import "../../../styles/preferences-panel.css";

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

      <div className="preferences-content">
        <section className="preferences-section">
          <h3>Editor</h3>

          <div className="preference-item">
            <label htmlFor="editor-theme">Tema oscuro</label>
            <input id="editor-theme" type="checkbox" defaultChecked />
          </div>

          <div className="preference-item">
            <label htmlFor="editor-minimap">Minimapa</label>
            <input id="editor-minimap" type="checkbox" />
          </div>

          <div className="preference-item">
            <label htmlFor="editor-word-wrap">Ajuste de línea</label>
            <input id="editor-word-wrap" type="checkbox" />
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

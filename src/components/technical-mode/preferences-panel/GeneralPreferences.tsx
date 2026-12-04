import { useContext } from "react";
import TechnicalModePreferencesContext from "../../../context/technical-mode-preferences/TechnicaModePreferencesContext";

export default function GeneralPreferences() {
  const {
    darkMode,
    toggleDarkMode,
    minimap,
    toggleMinimap,
    wordWrap,
    toggleWordWrap,
  } = useContext(TechnicalModePreferencesContext);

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
    <section className="preferences-section">
      <h3>General</h3>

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
  );
}

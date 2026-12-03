import { useState, useContext } from "react";
import TechnicalModeContext from "../../context/technical-mode/TechnicalModeContext";
import EditorsPanel, { type EditorsPanelState } from "./editors-panel";
import Preview from "./Preview";
import PreferencesPanel from "./preferences-panel";
import "../../styles/technical-mode.css";

export default function TechnicalMode() {
  const { togglePreferences } = useContext(TechnicalModeContext);

  const [editorsContent, setEditorsContent] = useState<EditorsPanelState>({
    html: "",
    css: "",
    js: "",
  });

  const handleEditorsContentChange = (
    key: keyof EditorsPanelState,
    value: string,
  ) => {
    setEditorsContent((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="technical-mode">
      <header className="technical-toolbar">
        <button onClick={() => togglePreferences()}>Preferencias</button>
      </header>

      <div className="technical-workspace">
        <div className="panel">
          <section>
            <EditorsPanel
              value={editorsContent}
              updateValue={handleEditorsContentChange}
            />
          </section>

          <section>
            <Preview editors={editorsContent} />
          </section>
        </div>

        <PreferencesPanel />
      </div>
    </div>
  );
}

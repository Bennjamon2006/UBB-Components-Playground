import { useContext } from "react";
import TechnicalModeContext from "../../context/technical-mode/TechnicalModeContext";
import EditorsPanel from "./editors-panel";
import Preview from "./Preview";
import PreferencesPanel from "./preferences-panel";
import "../../styles/technical-mode.css";

export default function TechnicalMode() {
  const { togglePreferences } = useContext(TechnicalModeContext);

  return (
    <div className="technical-mode">
      <header className="technical-toolbar">
        <button onClick={() => togglePreferences()}>Preferencias</button>
      </header>

      <div className="technical-workspace">
        <div className="panel">
          <section>
            <EditorsPanel />
          </section>

          <section>
            <Preview />
          </section>
        </div>

        <PreferencesPanel />
      </div>
    </div>
  );
}

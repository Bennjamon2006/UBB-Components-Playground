import { useState } from "react";

import "../../styles/technical-mode.css";
import EditorsPanel from "./editors-panel";
import type { EditorsPanelState } from "./editors-panel";
import Preview from "./Preview";

export default function TechnicalMode() {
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
    <div className="panel">
      <section>
        <EditorsPanel
          value={editorsContent}
          updateValue={handleEditorsContentChange}
          initialTab="html"
        />
      </section>
      <section>
        <div className="tab">
          <h2>Preview</h2>
        </div>

        <div className="content">
          <Preview content={editorsContent.html} />
        </div>
      </section>
    </div>
  );
}

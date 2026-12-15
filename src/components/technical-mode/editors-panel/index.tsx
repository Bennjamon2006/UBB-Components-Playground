import { useState, useContext } from "react";
import TechnicalModeContext from "../../../context/technical-mode/TechnicalModeContext";
import HtmlEditor from "./HtmlEditor";
import CodeEditor from "./CodeEditor";
import "../../../styles/editors-panel.css";

export type EditorsPanelState = {
  html: string;
  css: string;
  js: string;
};

type EditorComponentProps = {
  onChange: (value: string) => void;
  value: string;
};

type EditorsPanelOption = {
  label: string;
  key: keyof EditorsPanelState;
  Component: React.ComponentType<EditorComponentProps>;
};

const editorsPanelOptions: EditorsPanelOption[] = [
  {
    label: "HTML",
    key: "html",
    Component: HtmlEditor,
  },
  {
    label: "CSS",
    key: "css",
    Component: (props) => <CodeEditor language="css" {...props} />,
  },
  {
    label: "JS",
    key: "js",
    Component: (props) => <CodeEditor language="javascript" {...props} />,
  },
];

type EditorsPanelProps = {
  initialTab?: keyof EditorsPanelState;
};

export default function EditorsPanel({ initialTab }: EditorsPanelProps) {
  const [activeTab, setActiveTab] = useState<keyof EditorsPanelState>(
    initialTab || "html",
  );
  const { editorsContent, updateEditorsContent } =
    useContext(TechnicalModeContext);

  const handleEditorChange = (key: keyof EditorsPanelState, value: string) => {
    updateEditorsContent(key, value);
  };

  const activeEditor = editorsPanelOptions.find(
    (option) => option.key === activeTab,
  );

  return (
    <>
      <div className="tabs">
        {editorsPanelOptions.map(({ label, key }) => (
          <button
            key={key}
            className={activeTab === key ? "active" : ""}
            onClick={() => setActiveTab(key)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="editor-content">
        {activeEditor && (
          <activeEditor.Component
            value={editorsContent[activeTab]}
            onChange={(value) => handleEditorChange(activeTab, value)}
          />
        )}
      </div>
    </>
  );
}

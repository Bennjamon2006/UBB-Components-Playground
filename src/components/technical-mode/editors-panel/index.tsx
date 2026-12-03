import { useState } from "react";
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
  value: EditorsPanelState;
  updateValue: (key: keyof EditorsPanelState, value: string) => void;
  initialTab?: keyof EditorsPanelState;
};

export default function EditorsPanel({
  value,
  updateValue,
  initialTab,
}: EditorsPanelProps) {
  const [activeTab, setActiveTab] = useState<keyof EditorsPanelState>(
    initialTab || "html",
  );

  const handleEditorChange = (key: keyof EditorsPanelState, value: string) => {
    updateValue(key, value);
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
            value={value[activeTab]}
            onChange={(value) => handleEditorChange(activeTab, value)}
          />
        )}
      </div>
    </>
  );
}

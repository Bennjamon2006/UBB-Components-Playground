import { Editor } from "@monaco-editor/react";
import type { EditorProps, Theme } from "@monaco-editor/react";
import { useContext } from "react";
import TechnicalModePreferencesContext from "../../../context/technical-mode-preferences/TechnicaModePreferencesContext";

export interface CodeEditorProps extends Omit<
  EditorProps,
  "onChange" | "value" | "language"
> {
  onChange: (value: string) => void;
  value: string;
  language: string;
}

export default function CodeEditor({
  onChange,
  value,
  language,
  ...rest
}: CodeEditorProps) {
  const { minimap, darkMode, wordWrap } = useContext(
    TechnicalModePreferencesContext,
  );

  const theme: Theme = darkMode ? "vs-dark" : "light";

  const handleEditorChange = (value: string | undefined) => {
    onChange(value || "");
  };

  return (
    <Editor
      height="100%"
      language={language}
      theme={theme}
      onChange={handleEditorChange}
      value={value}
      options={{
        wordWrap: wordWrap ? "on" : "off",
        minimap: { enabled: minimap, ...rest.options?.minimap },
        ...rest.options,
      }}
      {...rest}
    />
  );
}

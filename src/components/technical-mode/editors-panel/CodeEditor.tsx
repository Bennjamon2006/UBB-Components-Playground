import { Editor } from "@monaco-editor/react";
import type { EditorProps } from "@monaco-editor/react";

export interface CodeEditorProps extends Omit<
  EditorProps,
  "onChange" | "value" | "defaultLanguage"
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
  const handleEditorChange = (value: string | undefined) => {
    onChange(value || "");
  };

  return (
    <Editor
      height="100%"
      defaultLanguage={language}
      theme="vs-dark"
      onChange={handleEditorChange}
      value={value}
      options={{
        minimap: { enabled: false, ...rest.options?.minimap },
        ...rest.options,
      }}
      {...rest}
    />
  );
}

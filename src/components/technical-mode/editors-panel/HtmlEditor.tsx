import { useRef, useEffect } from "react";
import type { Monaco } from "@monaco-editor/react";
import { emmetHTML } from "emmet-monaco-es";

import type { CodeEditorProps } from "./CodeEditor";
import CodeEditor from "./CodeEditor";

type Dispatch = () => void;

type HtmlEditorProps = Omit<CodeEditorProps, "language">;

export default function HtmlEditor({
  onChange,
  value,
  ...rest
}: HtmlEditorProps) {
  const dispatchRef = useRef<Dispatch | null>(null);

  const handleEditorWillMount = (monaco: Monaco) => {
    dispatchRef.current = emmetHTML(monaco);
  };

  useEffect(() => {
    if (dispatchRef.current) {
      dispatchRef.current();
    }
  }, []);

  return (
    <CodeEditor
      language="html"
      onChange={onChange}
      value={value}
      beforeMount={handleEditorWillMount}
      {...rest}
    />
  );
}

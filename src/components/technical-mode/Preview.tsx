import { useContext } from "react";
import buildDocument from "../../utils/buildDocument";
import TechnicalModeContext from "../../context/technical-mode/TechnicalModeContext";
import StylesheetsContext from "../../context/style-sheets/StylesheetsContext";

export default function Preview() {
  const { editorsContent } = useContext(TechnicalModeContext);
  const { stylesheets } = useContext(StylesheetsContext);

  const content = buildDocument(stylesheets, editorsContent);

  return (
    <iframe
      title="Preview"
      srcDoc={content}
      sandbox="allow-scripts"
      style={{ width: "100%", height: "100%", border: "none" }}
    />
  );
}

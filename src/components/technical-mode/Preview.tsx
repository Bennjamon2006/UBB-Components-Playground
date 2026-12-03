import { useEffect } from "react";
import useQuery from "../../hooks/useQuery";
import stylesService from "../../services/stylesService";
import buildDocument from "../../utils/buildDocument";
import type { EditorsPanelState } from "./editors-panel";

export default function Preview({ editors }: { editors: EditorsPanelState }) {
  const { state: stylesState, execute: fetchStyles } = useQuery(
    stylesService.getAllStyleSheets,
  );

  useEffect(() => {
    fetchStyles();
  }, [fetchStyles]);

  if (stylesState.status === "loading") {
    return <div>Cargando estilos...</div>;
  }

  if (stylesState.status === "error") {
    console.error("Error fetching styles:", stylesState.error);
    return <div>Error al cargar estilos.</div>;
  }

  let content = editors.html;

  if (stylesState.status === "success") {
    content = buildDocument(stylesState.data, editors);
  }

  return (
    <iframe
      title="Preview"
      srcDoc={content}
      sandbox="allow-scripts"
      style={{ width: "100%", height: "100%", border: "none" }}
    />
  );
}

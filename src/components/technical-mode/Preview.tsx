import { useEffect } from "react";
import useQuery from "../../hooks/useQuery";
import stylesService from "../../services/stylesService";
import buildDocument from "../../utils/buildDocument";

export default function Preview({ content }: { content: string }) {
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

  if (stylesState.status === "success") {
    content = buildDocument(stylesState.data, content);
  }

  console.log("Preview content:", content);

  return (
    <iframe
      title="Preview"
      srcDoc={content}
      sandbox="allow-scripts"
      style={{ width: "100%", height: "100%", border: "none" }}
    />
  );
}

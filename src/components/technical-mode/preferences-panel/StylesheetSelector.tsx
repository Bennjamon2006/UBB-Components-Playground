import { useContext, useEffect } from "react";
import StylesheetContext from "../../../context/style-sheets/StylesheetsContext";
import useQuery from "../../../hooks/useQuery";
import stylesService from "../../../services/stylesService";
import type { AvailableStylesheet } from "../../../types/AvailableStylesheet";

export default function StylesheetSelector() {
  const { toggleStylesheet, isStylesheetActive } =
    useContext(StylesheetContext);
  const { state, execute } = useQuery(stylesService.getAvailableStylesheets);

  useEffect(() => {
    execute();
  }, [execute]);

  if (state.status === "loading") {
    return <p>Cargando hojas de estilos...</p>;
  }

  if (state.status === "error") {
    console.error("Error al cargar las hojas de estilos:", state.error);
    return <p>Error al cargar las hojas de estilos.</p>;
  }

  let availableStylesheets: AvailableStylesheet[] = [];

  if (state.status === "success") {
    availableStylesheets = state.data;
  }

  return (
    <div className="preferences-content">
      <section className="preferences-section">
        <h3>Hojas de estilos UBB</h3>

        {availableStylesheets.map((stylesheet) => (
          <div className="preference-item" key={stylesheet.key}>
            <label htmlFor={`style-${stylesheet.key}`}>{stylesheet.name}</label>
            <input
              id={`style-${stylesheet.key}`}
              type="checkbox"
              onChange={() => toggleStylesheet(stylesheet.key)}
              defaultChecked={isStylesheetActive(stylesheet.key)}
            />
          </div>
        ))}
      </section>
    </div>
  );
}

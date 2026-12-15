import { createContext } from "react";
import type { Stylesheet } from "../../types/Stylesheet";

interface StylesheetsState {
  stylesheets: Stylesheet[];
  toggleStylesheet: (stylesheetName: string) => void;
  isStylesheetActive: (stylesheetName: string) => boolean;
}

const StylesheetsContext = createContext<StylesheetsState>({
  stylesheets: [],
  toggleStylesheet: () => {},
  isStylesheetActive: () => false,
});

export default StylesheetsContext;

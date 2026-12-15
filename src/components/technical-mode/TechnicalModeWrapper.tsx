import type { ReactNode } from "react";

import TechnicalModePreferencesProvider from "../../context/technical-mode-preferences/TechnicaModePreferencesProvider";
import TechnicalModeProvider from "../../context/technical-mode/TechnicalModeProvider";
import StylesheetsProvider from "../../context/style-sheets/StylesheetsProvider";

interface TechnicalModeWrapperProps {
  children: ReactNode;
}

export default function TechnicalModeWrapper({
  children,
}: TechnicalModeWrapperProps) {
  return (
    <TechnicalModeProvider>
      <TechnicalModePreferencesProvider>
        <StylesheetsProvider>{children}</StylesheetsProvider>
      </TechnicalModePreferencesProvider>
    </TechnicalModeProvider>
  );
}

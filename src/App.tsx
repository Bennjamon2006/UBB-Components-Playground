import TechnicalMode from "./components/technical-mode";
import TechnicalModeProvider from "./context/technical-mode/TechnicalModeProvider";
import TechnicalModePreferencesProvider from "./context/technical-mode-preferences/TechnicaModePreferencesProvider";

export default function App() {
  return (
    <TechnicalModeProvider>
      <TechnicalModePreferencesProvider>
        <TechnicalMode />
      </TechnicalModePreferencesProvider>
    </TechnicalModeProvider>
  );
}

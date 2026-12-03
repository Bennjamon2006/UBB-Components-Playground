import TechnicalMode from "./components/technical-mode";
import TechnicalModeProvider from "./context/technical-mode/TechnicalModeProvider";

export default function App() {
  return (
    <TechnicalModeProvider>
      <TechnicalMode />
    </TechnicalModeProvider>
  );
}

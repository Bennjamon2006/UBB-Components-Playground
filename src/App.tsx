import TechnicalMode from "./components/technical-mode";
import TechnicalModeWrapper from "./components/technical-mode/TechnicalModeWrapper";

export default function App() {
  return (
    <TechnicalModeWrapper>
      <TechnicalMode />
    </TechnicalModeWrapper>
  );
}

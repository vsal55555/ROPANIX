import Converter from "./components/converter";
import LiveConverter from "./components/liveconverter";
import "./style.css";
import "./index.css";

function App() {
  return (
    <div className="container">
      <h1>Nepal Land Area Converter</h1>
      <h2>Anna, Ropani, Bigha, Sq. Meter</h2>
      <p className="subtitle">
        Convert land measurements between Nepali, Terai, and international units
      </p>
      <LiveConverter />
      <Converter />
    </div>
  );
}

export default App;

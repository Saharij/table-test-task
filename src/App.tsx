import "./App.css";
import { MatrixProvider } from "./context/MatrixProvider.tsx";
import { MatrixControls } from "./components/MatrixControls";
import { MatrixTable } from "./components/MatrixTable";

function App() {
  return (
    <MatrixProvider>
      <div className="app">
        <header>
          <p className="eyebrow">Frontend React Test Task</p>
          <h1>Interactive matrix with live statistics</h1>
          <p className="subtitle">
            Click cells to increment values, hover to discover nearest
            neighbors, and explore row distributions.
          </p>
        </header>
        <MatrixControls />
        <MatrixTable />
      </div>
    </MatrixProvider>
  );
}

export default App;

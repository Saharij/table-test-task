import { useMatrix } from "../../context/MatrixContext.tsx";
import { calculateMaxX } from "../../utils/matrix.ts";
import { Input } from "./Input";

export function MatrixControls() {
  const {
    m,
    n,
    x,
    generateDisabled,
    addRowDisabled,
    onMChange,
    onNChange,
    onXChange,
    addRow,
    generateRows,
  } = useMatrix();

  const handleNumber = (value: string) => {
    const parsed = Number(value);
    return Number.isNaN(parsed) ? 0 : parsed;
  };

  return (
    <section className="controls">
      <Input
        label="Rows (M)"
        id="rows"
        value={m}
        onChange={(e) => onMChange(handleNumber(e.target.value))}
      />
      <Input
        label="Columns (N)"
        id="cols"
        value={n}
        onChange={(e) => onNChange(handleNumber(e.target.value))}
      />
      <Input
        label="Nearest cells (X)"
        id="nearest"
        value={x}
        min={0}
        max={calculateMaxX(m, n)}
        onChange={(e) => onXChange(handleNumber(e.target.value))}
      />
      <button
        className={`button-primary ${generateDisabled ? "button-primary-disabled" : ""}`}
        onClick={generateRows}
        disabled={generateDisabled}
      >
        Generate
      </button>
      <button
        className={`button-primary ${addRowDisabled ? "button-primary-disabled" : ""}`}
        onClick={addRow}
        disabled={addRowDisabled}
      >
        Add row
      </button>
    </section>
  );
}

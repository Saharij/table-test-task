import { useEffect, useRef, useState, type ReactNode } from "react";
import { type MatrixContextValue, MatrixContext } from "./MatrixContext.tsx";
import type { Matrix } from "../types.ts";
import { createRow, calculateMaxX } from "../utils/matrix.ts";

export function MatrixProvider({ children }: { children: ReactNode }) {
  const [m, setM] = useState(5);
  const [n, setN] = useState(5);
  const [x, setX] = useState(5);
  const [rows, setRows] = useState<Matrix>([]);
  const [generatedM, setGeneratedM] = useState(5);
  const [generatedN, setGeneratedN] = useState(5);
  const nextId = useRef(1);

  const checkX = (maxX: number) => {
    if (maxX < 1) {
      setX(0);
    } else if (x > maxX) {
      setX(maxX);
    }
  };

  const generateRows = () => {
    nextId.current = 1;
    setRows(Array.from({ length: m }, () => createRow(n, nextId)));
    setGeneratedM(m);
    setGeneratedN(n);
    checkX(calculateMaxX(m, n));
  };

  useEffect(() => {
    generateRows();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onMChange = (value: number) => {
    setM(value);
  };

  const onNChange = (value: number) => {
    setN(value);
  };

  const onXChange = (value: number) => {
    if (value < 0) return;

    const maxX = calculateMaxX(m, n);
    setX(value > maxX ? maxX : value);
  };

  const incrementCell = (rowIndex: number, colIndex: number) => {
    setRows((prev) =>
      prev.map((row, rIdx) =>
        rIdx === rowIndex
          ? row.map((cell, cIdx) =>
              cIdx === colIndex ? { ...cell, amount: cell.amount + 1 } : cell,
            )
          : row,
      ),
    );
  };

  const addRowDisabled = generatedM >= 99 || generatedN < 1;

  const addRow = () => {
    if (addRowDisabled) return;

    const newM = generatedM + 1;
    const newRow = createRow(generatedN, nextId);

    setRows((prev) => [...prev, newRow]);
    setGeneratedM(newM);
    setM(newM);
  };

  const removeRow = (rowIndex: number) => {
    setRows((prev) => prev.filter((_, idx) => idx !== rowIndex));

    const newM = Math.max(0, generatedM - 1);

    setGeneratedM(newM);
    setM(newM);
    checkX(calculateMaxX(newM, n));
  };

  const generateDisabled =
    (m === generatedM && n === generatedN) ||
    m >= 100 ||
    n >= 100 ||
    m < 1 ||
    n < 1;

  const value: MatrixContextValue = {
    rows,
    m,
    n,
    x,
    generatedM,
    generatedN,
    generateDisabled,
    addRowDisabled,
    onMChange,
    onNChange,
    onXChange,
    incrementCell,
    addRow,
    removeRow,
    generateRows,
  };

  return (
    <MatrixContext.Provider value={value}>{children}</MatrixContext.Provider>
  );
}

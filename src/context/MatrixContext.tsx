import { createContext, useContext } from "react";
import type { Matrix } from "../types.ts";

export type MatrixContextValue = {
  rows: Matrix;
  m: number;
  n: number;
  x: number;
  generatedM: number;
  generatedN: number;
  addRowDisabled: boolean;
  generateDisabled: boolean;
  onMChange: (value: number) => void;
  onNChange: (value: number) => void;
  onXChange: (value: number) => void;
  incrementCell: (rowIndex: number, colIndex: number) => void;
  addRow: () => void;
  removeRow: (rowIndex: number) => void;
  generateRows: () => void;
};

export const MatrixContext = createContext<MatrixContextValue | null>(null);

export function useMatrix(): MatrixContextValue {
  const ctx = useContext(MatrixContext);

  if (!ctx) {
    throw new Error("MatrixContext is missing");
  }

  return ctx;
}

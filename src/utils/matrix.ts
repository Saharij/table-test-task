import type { Cell, CellId, Matrix } from "../types.ts";

const MIN_VALUE = 100;
const MAX_VALUE = 999;

export function randomAmount(): number {
  return Math.floor(Math.random() * (MAX_VALUE - MIN_VALUE + 1)) + MIN_VALUE;
}

export function createRow(
  columns: number,
  nextId: { current: number },
): Cell[] {
  return Array.from({ length: columns }, () => ({
    id: nextId.current++,
    amount: randomAmount(),
  }));
}

export function rowSum(row: Cell[]): number {
  return row.reduce((sum, cell) => sum + cell.amount, 0);
}

export function percentile(values: number[], p: number): number {
  if (values.length === 0) return 0;

  const sorted = [...values].sort((a, b) => a - b);
  const index = (sorted.length - 1) * p;
  const lower = Math.floor(index);
  const upper = Math.ceil(index);

  if (lower === upper) return sorted[lower];

  const weight = index - lower;

  return sorted[lower] + (sorted[upper] - sorted[lower]) * weight;
}

export function formatPercentile(value: number): string {
  if (Number.isInteger(value)) return `${value}`;
  return value.toFixed(1);
}

export function findNearestCellIds(
  matrix: Matrix,
  hoveredId: CellId,
  count: number,
): Set<CellId> {
  let targetAmount = 0;
  const allCells: Cell[] = [];

  for (const row of matrix) {
    for (const cell of row) {
      if (cell.id === hoveredId) {
        targetAmount = cell.amount;
      }
      allCells.push(cell);
    }
  }

  const candidates = allCells.filter((cell) => cell.id !== hoveredId);
  candidates.sort((a, b) => {
    const diffA = Math.abs(a.amount - targetAmount);
    const diffB = Math.abs(b.amount - targetAmount);
    if (diffA !== diffB) return diffA - diffB;
    return a.id - b.id;
  });

  const picked = candidates.slice(0, Math.min(count, candidates.length));
  return new Set(picked.map((cell) => cell.id));
}

export const calculateMaxX = (m: number, n: number): number => {
  return Math.max(0, m * n - 1);
};

import { useMemo, useState } from "react";
import { useMatrix } from "../../context/MatrixContext.tsx";
import {
  findNearestCellIds,
  formatPercentile,
  percentile,
  rowSum,
} from "../../utils/matrix.ts";
import { TableRow } from "../TableRow";
import { PercentileRow } from "../PercentileRow";
import type { CellId } from "../../types.ts";

export function MatrixTable() {
  const { rows, x, incrementCell, removeRow } = useMatrix();

  const [hoveredCellId, setHoveredCellId] = useState<CellId | null>(null);
  const [hoveredSumRow, setHoveredSumRow] = useState<number | null>(null);

  const columns = rows[0]?.length ?? 0;

  const rowSums = useMemo(() => rows.map((row) => rowSum(row)), [rows]);

  const maxRowValues = useMemo(
    () => rows.map((row) => Math.max(0, ...row.map((cell) => cell.amount))),
    [rows],
  );

  const columnPercentiles = useMemo(() => {
    if (rows.length === 0 || columns === 0) return [];

    const buckets: number[][] = Array.from({ length: columns }, () => []);

    rows.forEach((row) => {
      row.forEach((cell, colIdx) => {
        buckets[colIdx].push(cell.amount);
      });
    });

    return buckets.map((values) => percentile(values, 0.6));
  }, [rows, columns]);

  const nearestIds = useMemo(() => {
    if (hoveredCellId === null || hoveredSumRow !== null || x <= 0) {
      return new Set<CellId>();
    }

    return findNearestCellIds(rows, hoveredCellId, x);
  }, [hoveredCellId, hoveredSumRow, rows, x]);

  if (rows.length === 0 || columns === 0) {
    return (
      <div className="empty">No data yet. Set M and N to build a table.</div>
    );
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th className="corner"></th>
            {Array.from({ length: columns }, (_, index) => (
              <th key={`col-${index}`}>Column {index + 1}</th>
            ))}
            <th className="sum-col">Sum</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <TableRow
              key={`row-${rowIndex}`}
              row={row}
              rowIndex={rowIndex}
              rowSum={rowSums[rowIndex]}
              maxInRow={maxRowValues[rowIndex] || 1}
              nearestIds={nearestIds}
              showPercent={hoveredSumRow === rowIndex}
              onCellClick={(colIndex) => incrementCell(rowIndex, colIndex)}
              onCellEnter={(cellId) => setHoveredCellId(cellId)}
              onCellLeave={() => setHoveredCellId(null)}
              onSumEnter={() => setHoveredSumRow(rowIndex)}
              onSumLeave={() => setHoveredSumRow(null)}
              onRemoveRow={() => removeRow(rowIndex)}
            />
          ))}
        </tbody>
        <tfoot>
          <PercentileRow
            label="60th percentile"
            values={columnPercentiles.map((value) => formatPercentile(value))}
          />
        </tfoot>
      </table>
    </div>
  );
}

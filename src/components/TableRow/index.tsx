import type { Cell, CellId } from "../../types.ts";
import { TableCell } from "../TableCell";
import { DeleteIcon } from "../../assets/DeleteIcon.tsx";

interface TableRowProps {
  row: Cell[];
  rowIndex: number;
  rowSum: number;
  maxInRow: number;
  nearestIds: Set<CellId>;
  showPercent: boolean;
  onCellClick: (colIndex: number) => void;
  onCellEnter: (cellId: CellId) => void;
  onCellLeave: () => void;
  onSumEnter: () => void;
  onSumLeave: () => void;
  onRemoveRow: () => void;
}

export function TableRow({
  row,
  rowIndex,
  rowSum,
  maxInRow,
  nearestIds,
  showPercent,
  onCellClick,
  onCellEnter,
  onCellLeave,
  onSumEnter,
  onSumLeave,
  onRemoveRow,
}: TableRowProps) {
  return (
    <tr>
      <th className="row-header">
        <div>
          <span>Row {rowIndex + 1}</span>
          <div
            onClick={onRemoveRow}
            aria-label={`Remove row ${rowIndex + 1}`}
            title="Delete this row forever!"
          >
            <DeleteIcon />
          </div>
        </div>
      </th>
      {row.map((cell, colIndex) => (
        <TableCell
          key={cell.id}
          cell={cell}
          isNearest={nearestIds.has(cell.id)}
          showPercent={showPercent}
          rowSum={rowSum}
          maxInRow={maxInRow}
          onClick={() => onCellClick(colIndex)}
          onEnter={() => onCellEnter(cell.id)}
          onLeave={onCellLeave}
        />
      ))}
      <td
        className="sum-col"
        onMouseEnter={onSumEnter}
        onMouseLeave={onSumLeave}
      >
        {rowSum}
      </td>
    </tr>
  );
}

import type { Cell } from "../../types.ts";

interface TableCellProps {
  cell: Cell;
  isNearest: boolean;
  showPercent: boolean;
  rowSum: number;
  maxInRow: number;
  onClick: () => void;
  onEnter: () => void;
  onLeave: () => void;
}

export function TableCell({
  cell,
  isNearest,
  showPercent,
  rowSum,
  maxInRow,
  onClick,
  onEnter,
  onLeave,
}: TableCellProps) {
  const safeRowSum = rowSum || 1;
  const heat = showPercent ? cell.amount / maxInRow : 0;
  const displayValue = showPercent
    ? `${Math.round((cell.amount / safeRowSum) * 100)}%`
    : cell.amount;

  return (
    <td
      className={isNearest ? "nearest" : undefined}
      style={
        showPercent
          ? {
              backgroundColor: `rgba(255, 122, 0, ${0.15 + heat * 0.65})`,
              color: heat > 0.55 ? "#1a0d00" : "#2b1500",
            }
          : undefined
      }
      onClick={onClick}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      {displayValue}
    </td>
  );
}

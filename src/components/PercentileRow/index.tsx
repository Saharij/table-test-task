interface PercentileRowProps {
  label: string;
  values: string[];
}

export function PercentileRow({ label, values }: PercentileRowProps) {
  return (
    <tr>
      <th className="row-header">{label}</th>
      {values.map((value, index) => (
        <td key={`perc-${index}`} className="percentile">
          {value}
        </td>
      ))}
      <td className="sum-col muted">—</td>
    </tr>
  );
}

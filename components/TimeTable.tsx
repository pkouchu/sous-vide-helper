// components/TimeTable.tsx
import { formatTime, type TimeRow } from '@/lib/calculator';

interface Props {
  rows: TimeRow[];
}

export function TimeTable({ rows }: Props) {
  return (
    <table className="time-table" aria-label="Pasteurization times">
      <thead>
        <tr>
          <th scope="col">Temp</th>
          <th scope="col">Time</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(row => (
          <tr key={row.temp}>
            <td>{row.temp}°F</td>
            <td>{formatTime(row.minutes)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

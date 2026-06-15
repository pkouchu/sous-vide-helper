// components/TimeTable.tsx
import styles from '@/styles/Home.module.css';
import { formatTime, type TimeRow } from '@/lib/calculator';

interface Props {
  rows: TimeRow[];
}

export function TimeTable({ rows }: Props) {
  return (
    <table className={styles.timeTable} aria-label="Pasteurization times">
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

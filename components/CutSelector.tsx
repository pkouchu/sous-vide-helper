// components/CutSelector.tsx
import styles from '@/styles/Home.module.css';
import { CUTS, type Protein } from '@/lib/pasteurization-data';

interface Props {
  protein: Protein;
  value: string;
  onChange: (cut: string) => void;
}

export function CutSelector({ protein, value, onChange }: Props) {
  const cuts = CUTS[protein];
  return (
    <div>
      <label htmlFor="cut-select" className={styles.sectionLabel}>Cut</label>
      <select
        id="cut-select"
        aria-label="Cut"
        className={styles.cutSelect}
        value={value}
        onChange={e => onChange(e.target.value)}
      >
        {cuts.map(cut => (
          <option key={cut} value={cut}>{cut}</option>
        ))}
      </select>
    </div>
  );
}

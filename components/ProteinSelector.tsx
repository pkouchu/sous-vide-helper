// components/ProteinSelector.tsx
import styles from '@/styles/Home.module.css';
import { PROTEINS, type Protein } from '@/lib/pasteurization-data';

interface Props {
  value: Protein;
  onChange: (protein: Protein) => void;
}

export function ProteinSelector({ value, onChange }: Props) {
  return (
    <div className={styles.proteinSelector} role="group" aria-label="Protein">
      {PROTEINS.map(protein => (
        <button
          key={protein}
          type="button"
          className={`${styles.proteinBtn}${value === protein ? ` ${styles.proteinBtnActive}` : ''}`}
          aria-pressed={value === protein}
          onClick={() => onChange(protein)}
        >
          {protein.charAt(0).toUpperCase() + protein.slice(1)}
        </button>
      ))}
    </div>
  );
}

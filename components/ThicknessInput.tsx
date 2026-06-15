// components/ThicknessInput.tsx
import styles from '@/styles/Home.module.css';

interface Props {
  value: number;
  onChange: (thickness: number) => void;
}

export function ThicknessInput({ value, onChange }: Props) {
  return (
    <div>
      <label htmlFor="thickness-slider" className={styles.sectionLabel}>
        Thickness — <strong>{value}"</strong>
      </label>
      <input
        id="thickness-slider"
        type="range"
        role="slider"
        min={1}
        max={3}
        step={0.25}
        value={value}
        className={styles.thicknessSlider}
        onChange={e => onChange(parseFloat(e.target.value))}
      />
      <div className={styles.thicknessRangeLabels}>
        <span>1"</span>
        <span>3"</span>
      </div>
    </div>
  );
}

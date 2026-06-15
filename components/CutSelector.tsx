// components/CutSelector.tsx
import { CUTS, type Protein } from '@/lib/pasteurization-data';

interface Props {
  protein: Protein;
  value: string;
  onChange: (cut: string) => void;
}

export function CutSelector({ protein, value, onChange }: Props) {
  const cuts = CUTS[protein];

  return (
    <div className="field">
      <label htmlFor="cut-select" className="field-label">Cut</label>
      <select
        id="cut-select"
        aria-label="Cut"
        className="cut-select"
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

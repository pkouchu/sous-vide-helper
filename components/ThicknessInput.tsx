// components/ThicknessInput.tsx

interface Props {
  value: number;
  onChange: (thickness: number) => void;
}

export function ThicknessInput({ value, onChange }: Props) {
  return (
    <div className="field">
      <label htmlFor="thickness-slider" className="field-label">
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
        className="thickness-slider"
        onChange={e => onChange(parseFloat(e.target.value))}
      />
      <div className="thickness-range-labels">
        <span>1"</span>
        <span>3"</span>
      </div>
    </div>
  );
}

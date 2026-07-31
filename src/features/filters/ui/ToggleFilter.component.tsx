interface Props {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}

export function ToggleFilterComponent({ label, checked, onChange }: Props) {
  return (
    <label className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 rounded border-input"
      />
      {label}
    </label>
  );
}

interface InputProps {
  label: string;
  id: string;
  value: number;
  min?: number;
  max?: number;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export const Input = ({
  label,
  id,
  value,
  min = 0,
  max = 99,
  onChange,
}: InputProps) => {
  return (
    <div className="control">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="number"
        min={min}
        max={max}
        value={value}
        onChange={onChange}
      />
    </div>
  );
};

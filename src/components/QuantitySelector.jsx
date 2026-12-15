import { Minus, Plus } from 'lucide-react';

export function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 20,
  size = 'md',
  label = 'Quantidade',
}) {
  return (
    <div
      className={`qty-selector ${size === 'sm' ? 'qty-selector--sm' : ''}`}
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        className="qty-selector__btn"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Diminuir quantidade"
      >
        <Minus size={size === 'sm' ? 14 : 16} />
      </button>
      <span className="qty-selector__value" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className="qty-selector__btn"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Aumentar quantidade"
      >
        <Plus size={size === 'sm' ? 14 : 16} />
      </button>
    </div>
  );
}

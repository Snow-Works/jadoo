'use client';

import styles from './Filters.module.css';

interface FiltersProps {
  priceCeiling: number;
  maxPrice: number | null;
  onMaxPriceChange: (v: number | null) => void;
  stops: 'any' | '0' | '1';
  onStopsChange: (v: 'any' | '0' | '1') => void;
  airlines: string[];
  selectedAirlines: string[];
  onAirlinesChange: (v: string[]) => void;
  timeWindows: string[];
  onTimeWindowsChange: (v: string[]) => void;
}

const TIME_WINDOWS = [
  { value: 'early', label: 'Early morning (00:00 – 06:00)' },
  { value: 'morning', label: 'Morning (06:00 – 12:00)' },
  { value: 'afternoon', label: 'Afternoon (12:00 – 18:00)' },
  { value: 'evening', label: 'Evening (18:00 – 24:00)' },
];

export default function Filters({
  priceCeiling,
  maxPrice,
  onMaxPriceChange,
  stops,
  onStopsChange,
  airlines,
  selectedAirlines,
  onAirlinesChange,
  timeWindows,
  onTimeWindowsChange,
}: FiltersProps) {
  const toggleAirline = (name: string) => {
    onAirlinesChange(
      selectedAirlines.includes(name)
        ? selectedAirlines.filter((a) => a !== name)
        : [...selectedAirlines, name]
    );
  };

  const toggleWindow = (value: string) => {
    onTimeWindowsChange(
      timeWindows.includes(value)
        ? timeWindows.filter((w) => w !== value)
        : [...timeWindows, value]
    );
  };

  return (
    <aside className={styles.sidebar}>
      <h3 className={styles.heading}>Filters</h3>

      {/* Price */}
      <div className={styles.group}>
        <p className={styles.groupTitle}>Max price</p>
        <input
          type="range"
          min={0}
          max={priceCeiling || 1}
          value={maxPrice ?? priceCeiling}
          onChange={(e) => onMaxPriceChange(Number(e.target.value))}
          className={styles.slider}
        />
        <div className={styles.priceRow}>
          <span>$0</span>
          <span>${(maxPrice ?? priceCeiling).toLocaleString()}</span>
        </div>
        {maxPrice !== null && (
          <button
            className={styles.clearBtn}
            onClick={() => onMaxPriceChange(null)}
          >
            Reset price
          </button>
        )}
      </div>

      {/* Stops */}
      <div className={styles.group}>
        <p className={styles.groupTitle}>Stops</p>
        <label className={styles.radioRow}>
          <input
            type="radio"
            name="stops"
            checked={stops === 'any'}
            onChange={() => onStopsChange('any')}
          />
          Any
        </label>
        <label className={styles.radioRow}>
          <input
            type="radio"
            name="stops"
            checked={stops === '0'}
            onChange={() => onStopsChange('0')}
          />
          Direct only
        </label>
        <label className={styles.radioRow}>
          <input
            type="radio"
            name="stops"
            checked={stops === '1'}
            onChange={() => onStopsChange('1')}
          />
          1 stop
        </label>
      </div>

      {/* Airlines */}
      <div className={styles.group}>
        <p className={styles.groupTitle}>Airlines</p>
        {airlines.map((a) => (
          <label key={a} className={styles.checkRow}>
            <input
              type="checkbox"
              checked={selectedAirlines.includes(a)}
              onChange={() => toggleAirline(a)}
            />
            {a}
          </label>
        ))}
      </div>

      {/* Departure time */}
      <div className={styles.group}>
        <p className={styles.groupTitle}>Departure time</p>
        {TIME_WINDOWS.map((w) => (
          <label key={w.value} className={styles.checkRow}>
            <input
              type="checkbox"
              checked={timeWindows.includes(w.value)}
              onChange={() => toggleWindow(w.value)}
            />
            {w.label}
          </label>
        ))}
      </div>
    </aside>
  );
}

import styles from './CategoryFilter.module.css';

export interface CategoryFilterOption {
  value: string;
  label: string;
}

interface CategoryFilterProps {
  options: CategoryFilterOption[];
  value: string;
  onChange: (value: string) => void;
  /** What's showing now. Screen readers hear it each time it changes. */
  status: string;
}

/**
 * Pills for showing one category at a time. They are radio buttons, so only
 * one can be picked, arrow keys move between them, and screen readers announce
 * a single choice.
 */
export function CategoryFilter({
  options,
  value,
  onChange,
  status,
}: CategoryFilterProps) {
  return (
    <div className={styles.filter}>
      <fieldset className={styles.group}>
        <legend className={styles.legend}>Choose a category</legend>
        <div className={styles.pills}>
          {options.map((option) => (
            <label className={styles.pill} key={option.value}>
              <input
                className={styles.radio}
                type="radio"
                name="category"
                value={option.value}
                checked={option.value === value}
                onChange={() => onChange(option.value)}
              />
              <span className={styles.mark} aria-hidden="true" />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>
      <p role="status" className={styles.status}>
        {status}
      </p>
    </div>
  );
}

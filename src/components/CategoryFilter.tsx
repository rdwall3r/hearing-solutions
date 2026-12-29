import styles from './CategoryFilter.module.css';

export interface CategoryFilterOption {
  value: string;
  label: string;
}

interface CategoryFilterProps {
  options: CategoryFilterOption[];
  /** The picked options. Empty means "All". */
  values: string[];
  onChange: (values: string[]) => void;
  /** What's showing now. Screen readers hear it each time it changes. */
  status: string;
}

/**
 * Pills for showing one or more categories. They are checkboxes. "All" is on
 * when nothing else is: picking it clears the others, and clearing the last
 * other one turns it back on, so there's always something to show.
 */
export function CategoryFilter({
  options,
  values,
  onChange,
  status,
}: CategoryFilterProps) {
  function toggle(value: string) {
    onChange(
      values.includes(value)
        ? values.filter((v) => v !== value)
        : [...values, value],
    );
  }

  return (
    <div className={styles.filter}>
      <fieldset className={styles.group}>
        <legend className={styles.legend}>Choose one or more categories</legend>
        <div className={styles.pills}>
          <Pill
            label="All"
            checked={values.length === 0}
            onChange={() => onChange([])}
          />
          {options.map((option) => (
            <Pill
              key={option.value}
              label={option.label}
              checked={values.includes(option.value)}
              onChange={() => toggle(option.value)}
            />
          ))}
        </div>
      </fieldset>
      <p role="status" className={styles.status}>
        {status}
      </p>
    </div>
  );
}

function Pill({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className={styles.pill}>
      <input
        className={styles.input}
        type="checkbox"
        checked={checked}
        onChange={onChange}
      />
      <span className={styles.mark} aria-hidden="true" />
      {label}
    </label>
  );
}

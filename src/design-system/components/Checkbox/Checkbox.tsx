import { useId, type ComponentPropsWithRef } from "react";
import { clsx } from "clsx";
import { FieldError } from "../FieldError/FieldError";
import styles from "./Checkbox.module.css";

export interface CheckboxProps extends Omit<ComponentPropsWithRef<"input">, "type"> {
  /** What checking the box means, as a full sentence. */
  label: React.ReactNode;
  /** Error message. When set, the checkbox is marked aria-invalid. */
  error?: React.ReactNode;
  optional?: boolean;
}

/** One checkbox in a large outlined box, to match RadioGroup's options. */
export function Checkbox({
  label,
  error,
  optional,
  id: idProp,
  className,
  ...inputProps
}: CheckboxProps) {
  const generated = useId();
  const id = idProp ?? generated;
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className={clsx(styles.field, { [styles.invalid]: !!error }, className)}>
      <div className={styles.box}>
        <input
          className={styles.input}
          type="checkbox"
          required={!optional}
          {...inputProps}
          id={id}
          aria-describedby={errorId}
          aria-invalid={error ? true : undefined}
        />
        <label htmlFor={id}>
          {label}
          {optional && <span className={styles.optional}> (optional)</span>}
        </label>
      </div>
      {error && <FieldError id={errorId!}>{error}</FieldError>}
    </div>
  );
}

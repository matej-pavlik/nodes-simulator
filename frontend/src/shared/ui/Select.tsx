import { Icon } from '@iconify-icon/react';
import { cx } from 'class-variance-authority';
import { useId } from 'react';

interface SelectProps {
  className?: string;
  onChange?: (value: string) => void;
  options: Array<{ label: string; value: string }>;
}

export default function Select({ className, onChange, options, ...props }: SelectProps) {
  const id = useId();

  return (
    <div className={cx('relative flex items-center', className)}>
      <select
        className="hover:inset-shadow field-sizing-content w-full cursor-pointer appearance-none rounded-md border border-gray-200 bg-white py-3 pr-9 pl-4 text-sm font-semibold transition-colors ease-in hover:border-gray-800 focus:border-gray-800 focus:outline-none"
        id={id}
        onChange={(e) => onChange?.(e.target.value)}
        {...props}
      >
        {options.map(({ label, value }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
      <Icon className="pointer-events-none absolute right-3.25" icon="ph:caret-down-bold" />
    </div>
  );
}

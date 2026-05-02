interface IconProps {
  name: string;
  className?: string;
  size?: number;
}

export const Icon = ({ name, className = "", size }: IconProps) => (
  <span
    className={`material-symbols-outlined ${className}`}
    style={size ? { fontSize: `${size}px` } : undefined}
  >
    {name}
  </span>
);

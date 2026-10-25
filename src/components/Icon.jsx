const Icon = ({
  name,
  filled = false,
  size = 24,
  className = '',
  weight = 400,
  style,
  ...rest
}) => {
  const variation = `'FILL' ${filled ? 1 : 0}, 'wght' ${weight}, 'GRAD' 0, 'opsz' ${size}`;

  return (
    <span
      className={`material-symbols-outlined ${className}`}
      style={{ fontSize: size, fontVariationSettings: variation, ...style }}
      aria-hidden="true"
      {...rest}
    >
      {name}
    </span>
  );
};

export default Icon;
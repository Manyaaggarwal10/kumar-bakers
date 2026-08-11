export default function FloatingIcon({
  emoji = '🍩',
  size = 32,
  className = '',
  animation = 'animate-float',
  delay = '0s',
}) {
  return (
    <span
      aria-hidden="true"
      className={`select-none inline-block ${animation} ${className}`}
      style={{ fontSize: size, animationDelay: delay }}
    >
      {emoji}
    </span>
  );
}

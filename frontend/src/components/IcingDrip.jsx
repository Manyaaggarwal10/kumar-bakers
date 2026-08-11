/**
 * IcingDrip — the site's signature decorative motif: a row of soft, solid
 * -colour "drips" along the top edge of a card, echoing melted icing.
 * No gradients are used, per the flat/premium visual direction.
 */
const DEFAULT_HEIGHTS = [16, 26, 12, 30, 18, 34, 14, 24, 20, 28, 15, 32, 17, 12, 24, 19];

export default function IcingDrip({
  color = '#5C3A21',
  heights = DEFAULT_HEIGHTS,
  thickness = 14,
  className = '',
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute top-0 left-0 right-0 flex ${className}`}
      style={{ transform: 'translateY(-1px)' }}
    >
      {heights.map((h, i) => (
        <span
          key={i}
          style={{
            flex: '1 1 0%',
            height: thickness + h,
            marginLeft: i === 0 ? 0 : '-3%',
            background: color,
            borderBottomLeftRadius: '50% 45%',
            borderBottomRightRadius: '50% 45%',
          }}
        />
      ))}
    </div>
  );
}

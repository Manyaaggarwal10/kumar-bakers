export default function EmptyState({ emoji = '🧁', title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-12 px-6">
      <span className="text-5xl mb-3" aria-hidden="true">
        {emoji}
      </span>
      <p className="font-display text-lg text-choc-900 mb-1">{title}</p>
      {description && <p className="text-sm text-choc-700/70 max-w-xs mb-4">{description}</p>}
      {action}
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';

/**
 * Click-to-select, double-click-to-edit text. Used for category names and
 * item names/prices in the admin dashboard. Commits on blur/Enter, cancels
 * on Escape.
 */
export default function InlineEditableText({
  value,
  onSave,
  type = 'text',
  textClassName = '',
  inputClassName = '',
  formatDisplay,
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const inputRef = useRef(null);

  useEffect(() => setDraft(value), [value]);

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [editing]);

  const commit = () => {
    setEditing(false);
    const trimmed = typeof draft === 'string' ? draft.trim() : draft;
    if (trimmed === '' || trimmed === null || trimmed === undefined) {
      setDraft(value);
      return;
    }
    if (String(trimmed) !== String(value)) {
      onSave(trimmed);
    }
  };

  const cancel = () => {
    setDraft(value);
    setEditing(false);
  };

  if (editing) {
    return (
      <input
        ref={inputRef}
        type={type}
        min={type === 'number' ? 0 : undefined}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === 'Enter') commit();
          if (e.key === 'Escape') cancel();
        }}
        onClick={(e) => e.stopPropagation()}
        onDoubleClick={(e) => e.stopPropagation()}
        className={`w-full rounded-lg px-2 py-1 border-2 border-toffee-500 bg-cream-100 text-choc-900 text-sm focus:outline-none ${inputClassName}`}
      />
    );
  }

  return (
    <span
      onDoubleClick={(e) => {
        e.stopPropagation();
        setEditing(true);
      }}
      className={`truncate cursor-text ${textClassName}`}
      title="Double-click to edit"
    >
      {formatDisplay ? formatDisplay(value) : value}
    </span>
  );
}

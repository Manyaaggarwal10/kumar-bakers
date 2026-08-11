import { Search, Loader2 } from 'lucide-react';

export default function MenuSearchBar({ value, onChange, searching }) {
  return (
    <div className="relative max-w-xl mx-auto">
      <Search size={19} className="absolute left-5 top-1/2 -translate-y-1/2 text-choc-700/50" aria-hidden="true" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search categories or items..."
        aria-label="Search categories or items"
        className="w-full bg-cream-100 border-2 border-choc-800/12 rounded-full pl-12 pr-11 py-3.5 text-choc-900 placeholder:text-choc-700/40 shadow-card focus:border-toffee-500 focus:shadow-soft transition-all duration-200"
      />
      {searching && (
        <Loader2
          size={18}
          className="absolute right-5 top-1/2 -translate-y-1/2 text-toffee-500 animate-spin"
          aria-hidden="true"
        />
      )}
    </div>
  );
}

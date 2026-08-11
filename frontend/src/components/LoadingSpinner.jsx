export default function LoadingSpinner({ label = 'Loading…', size = 'md' }) {
  const dims = size === 'sm' ? 'w-5 h-5 border-2' : 'w-9 h-9 border-[3px]';
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-10 text-choc-700/70">
      <span
        className={`${dims} rounded-full border-choc-800/20 border-t-toffee-500 animate-spin`}
        aria-hidden="true"
      />
      <p className="text-sm font-medium">{label}</p>
    </div>
  );
}

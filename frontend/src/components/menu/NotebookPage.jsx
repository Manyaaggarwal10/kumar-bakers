import { forwardRef } from 'react';
import IcingDrip from '../IcingDrip.jsx';

/**
 * One page of the menu "notebook" — a category name and its items, with
 * prices right-aligned behind a dotted leader so they never touch the item
 * name. Must be a forwardRef component: react-pageflip attaches its own
 * ref to the page's root DOM node.
 */
const NotebookPage = forwardRef(function NotebookPage({ category, matchedItemIds, dripColor }, ref) {
  const items = category?.items ?? [];

  return (
    <div ref={ref} className="relative w-full h-full bg-cream-50 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'repeating-linear-gradient(to bottom, transparent, transparent 30px, rgba(74,46,31,0.05) 31px)',
          backgroundPositionY: '86px',
        }}
        aria-hidden="true"
      />
      <div className="absolute left-0 top-0 bottom-0 w-6 sm:w-7 bg-choc-800/[0.04] border-r border-choc-800/10" aria-hidden="true" />

      <IcingDrip color={dripColor} thickness={12} />

      <div className="relative h-full flex flex-col pt-9 pb-6 pl-9 pr-6 sm:pl-12 sm:pr-8">
        <h2 className="font-hand text-4xl sm:text-5xl leading-none text-choc-900 mb-1.5">
          {category?.name}
        </h2>
        <div className="h-0.5 w-16 bg-blush-300 rounded-full mb-5" aria-hidden="true" />

        {items.length === 0 ? (
          <p className="text-sm text-choc-700/60 italic mt-2">Nothing in this category yet.</p>
        ) : (
          <ul className="flex-1 overflow-y-auto space-y-3.5 pr-1">
            {items.map((item) => {
              const highlighted = matchedItemIds?.has(item.id);
              return (
                <li
                  key={item.id}
                  className={`flex items-baseline gap-2 rounded-lg transition-colors duration-300 ${
                    highlighted ? '-mx-2 px-2 py-1 bg-blush-200/70' : ''
                  }`}
                >
                  <span className="whitespace-nowrap text-choc-800 font-semibold text-sm sm:text-base">
                    {item.name}
                  </span>
                  <span className="flex-1 border-b border-dotted border-choc-400/60 mb-[3px]" aria-hidden="true" />
                  <span className="whitespace-nowrap font-display font-semibold text-toffee-600 text-sm sm:text-base">
                    ₹{item.price}
                  </span>
                </li>
              );
            })}
          </ul>
        )}

        <p className="text-[11px] text-choc-700/35 text-center mt-4 tracking-wide">
          Kumar Bakers · {category?.name}
        </p>
      </div>
    </div>
  );
});

export default NotebookPage;

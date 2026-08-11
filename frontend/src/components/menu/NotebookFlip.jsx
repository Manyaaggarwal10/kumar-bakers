import { forwardRef, useImperativeHandle, useRef } from 'react';
import HTMLFlipBook from 'react-pageflip';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import NotebookPage from './NotebookPage.jsx';

const DRIP_COLORS = ['#5C3A21', '#DE7C3E', '#F6C9D8', '#8B5A2B', '#C7652A'];

const NotebookFlip = forwardRef(function NotebookFlip({ categories, matchedItemIds, onFlip }, ref) {
  const bookRef = useRef(null);

  useImperativeHandle(ref, () => ({
    flipToPage: (index) => {
      bookRef.current?.pageFlip()?.flip(index);
    },
  }));

  return (
    <div className="flex items-center justify-center gap-2 sm:gap-4">
      <button
        type="button"
        onClick={() => bookRef.current?.pageFlip()?.flipPrev()}
        aria-label="Previous page"
        className="hidden sm:flex w-11 h-11 rounded-full items-center justify-center bg-cream-100 border-2 border-choc-800/12 text-choc-800 hover:border-toffee-500 hover:text-toffee-600 transition-colors shrink-0"
      >
        <ChevronLeft size={22} />
      </button>

      <div className="shadow-soft rounded-xl overflow-hidden">
        <HTMLFlipBook
          ref={bookRef}
          width={320}
          height={440}
          size="stretch"
          minWidth={280}
          maxWidth={420}
          minHeight={380}
          maxHeight={560}
          showCover={false}
          usePortrait
          drawShadow
          maxShadowOpacity={0.25}
          flippingTime={600}
          mobileScrollSupport
          onFlip={(e) => onFlip?.(e.data)}
          className="notebook-flipbook"
        >
          {categories.map((category, i) => (
            <NotebookPage
              key={category.id}
              category={category}
              matchedItemIds={matchedItemIds}
              dripColor={DRIP_COLORS[i % DRIP_COLORS.length]}
            />
          ))}
        </HTMLFlipBook>
      </div>

      <button
        type="button"
        onClick={() => bookRef.current?.pageFlip()?.flipNext()}
        aria-label="Next page"
        className="hidden sm:flex w-11 h-11 rounded-full items-center justify-center bg-cream-100 border-2 border-choc-800/12 text-choc-800 hover:border-toffee-500 hover:text-toffee-600 transition-colors shrink-0"
      >
        <ChevronRight size={22} />
      </button>
    </div>
  );
});

export default NotebookFlip;

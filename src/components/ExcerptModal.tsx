import { X, ArrowRight } from 'lucide-react';
import { CHAPTER_EXCERPT, BOOK_ASSETS, CHECKOUT_URL } from '../data/bookContent';
import { ResilientImage } from './ResilientImage';

interface ExcerptModalProps {
  mode: 'excerpt' | 'spread' | null;
  onClose: () => void;
}

export function ExcerptModal({ mode, onClose }: ExcerptModalProps) {
  if (!mode) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-heading"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E6E1DA] bg-[#FAF9F7] p-6 sm:p-10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-center justify-between gap-4 border-b border-[#E6E1DA] pb-4">
          <p className="text-xs font-medium text-[#7A6F66]">
            {mode === 'excerpt'
              ? `${CHAPTER_EXCERPT.chapterTitle} · Your Dog Is Watching You`
              : 'Full Front & Back Book Cover · Infinite Press'}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E6E1DA] bg-white text-[#181411] transition-colors duration-150 hover:bg-[#F3EFEA] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {mode === 'excerpt' ? (
          <div className="space-y-6">
            <h2
              id="modal-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#181411] [text-wrap:balance]"
            >
              {CHAPTER_EXCERPT.headline}
            </h2>
            <div className="space-y-4 text-base sm:text-lg leading-relaxed text-[#3D352E]">
              {CHAPTER_EXCERPT.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-[#E6E1DA] bg-white p-5">
              <div>
                <p className="font-display text-base font-bold text-[#181411]">
                  Curious to uncover the rest?
                </p>
                <p className="text-sm text-[#6B5F55]">
                  Get instant access to the full book right now for $19.
                </p>
              </div>
              <a
                href={CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#E85D04] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#D14F00] whitespace-nowrap shrink-0 tabular-nums"
              >
                <span>Buy Now — $19</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <h2
              id="modal-heading"
              className="font-display text-xl sm:text-2xl font-bold text-[#181411]"
            >
              Complete Cover Spread — Your Dog Is Watching You
            </h2>
            <div className="overflow-hidden rounded-xl border border-[#E6E1DA] bg-white">
              <ResilientImage
                src={BOOK_ASSETS.fullSpread}
                alt="Full front, spine, and back cover spread of Your Dog Is Watching You featuring Doomenicoo"
                className="w-full h-auto object-contain"
              />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <p className="text-sm text-[#574C43]">
                Infinite Press Edition · Instant digital download in PDF & EPUB
              </p>
              <a
                href={CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#E85D04] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#D14F00] whitespace-nowrap shrink-0 tabular-nums"
              >
                Buy Now — $19
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

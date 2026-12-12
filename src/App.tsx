import { useState } from 'react';
import { ArrowRight, BookOpen, Eye, Maximize2, Check } from 'lucide-react';
import {
  BOOK_ASSETS,
  BOOK_PRICE,
  CHECKOUT_URL,
  CURIOSITY_MYSTERIES,
  DIGITAL_EDITION,
  DISCOVERY_PILLARS,
  READER_TESTIMONIALS,
} from './data/bookContent';
import { Header } from './components/Header';
import { ResilientImage } from './components/ResilientImage';
import { ExcerptModal } from './components/ExcerptModal';

export default function App() {
  const [coverView, setCoverView] = useState<'3d' | 'spread'>('3d');
  const [activeMysteryId, setActiveMysteryId] = useState<string>(CURIOSITY_MYSTERIES[0].id);
  const [modalMode, setModalMode] = useState<'excerpt' | 'spread' | null>(null);

  const activeMystery =
    CURIOSITY_MYSTERIES.find((item) => item.id === activeMysteryId) ?? CURIOSITY_MYSTERIES[0];

  return (
    <div id="top" className="min-h-screen bg-[#FAF9F7] text-[#181411]">
      <Header />

      <main>
        {/* 1. HERO SECTION */}
        <section className="mx-auto max-w-[1200px] px-6 pt-10 pb-16 lg:pt-16 lg:pb-24">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy */}
            <div className="flex flex-col justify-between gap-8 lg:col-span-6">
              <div className="space-y-6">
                <p className="text-xs sm:text-sm font-medium text-[#6B5F55]">
                  Featuring Doomenicoo, the Beloved Dog on Instagram
                  <span className="mx-2 text-[#C9BFB4]" aria-hidden="true">·</span>
                  Infinite Press
                </p>

                <h1 className="font-display text-[clamp(2.25rem,3.9vw,3.5rem)] font-extrabold leading-[1.12] tracking-tight text-[#181411] [text-wrap:balance]">
                  Your dog is watching you. What is hidden behind those curious eyes?
                </h1>

                <p className="max-w-xl text-base sm:text-lg leading-[1.7] text-[#4A4038]">
                  You think you know your dog. Yet inside{' '}
                  <span className="font-semibold text-[#181411]">Your Dog Is Watching You</span>,
                  you will uncover the strange, fascinating truth about how he reads your emotions
                  before you speak, what he dreams about beside you, and what every quiet stare from
                  the sofa really means.
                </p>
              </div>

              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={CHECKOUT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-lg bg-[#E85D04] px-7 py-3.5 text-base font-bold text-white transition-all duration-150 hover:bg-[#D14F00] active:scale-[0.98] whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181411]"
                  >
                    <span>Buy Now — ${BOOK_PRICE}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setModalMode('excerpt')}
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-lg border border-[#DCD5CC] bg-white px-6 py-3.5 text-sm font-semibold text-[#181411] transition-colors duration-150 hover:border-[#181411] hover:bg-[#F3EFEA] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <BookOpen className="h-4 w-4 text-[#E85D04]" aria-hidden="true" />
                    <span>Read Chapter 1 Excerpt</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#6B5F55] tabular-nums">
                  <span>214 pages of canine science</span>
                  <span aria-hidden="true">·</span>
                  <span>Instant PDF + EPUB download for $19</span>
                  <span aria-hidden="true">·</span>
                  <span>30-day guarantee</span>
                </div>
              </div>
            </div>

            {/* Hero Book Visual Showcase */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-6">
              <div className="relative flex-1 overflow-hidden rounded-2xl border border-[#E6E1DA] bg-[#F3EFEA]">
                <div className="aspect-[4/4.3] w-full lg:h-full lg:aspect-auto">
                  <ResilientImage
                    src={coverView === '3d' ? BOOK_ASSETS.cover3D : BOOK_ASSETS.fullSpread}
                    alt={
                      coverView === '3d'
                        ? 'Your Dog Is Watching You 3D orange book cover'
                        : 'Your Dog Is Watching You complete front and back cover spread'
                    }
                    className="h-full w-full object-cover transition-opacity duration-200"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setModalMode('spread')}
                  className="absolute bottom-4 right-4 inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/25 bg-[#141210]/85 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-xs transition-colors hover:bg-[#141210] whitespace-nowrap cursor-pointer"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Inspect Full Cover</span>
                </button>
              </div>

              {/* Clean Segmented Switcher between Book Photos */}
              <div className="flex items-center justify-between gap-4 rounded-xl border border-[#E6E1DA] bg-white p-1.5">
                <div className="flex flex-1 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setCoverView('3d')}
                    className={`flex-1 min-h-[40px] rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      coverView === '3d'
                        ? 'bg-[#181411] text-white'
                        : 'text-[#574C43] hover:text-[#181411]'
                    }`}
                  >
                    3D Cover View
                  </button>
                  <button
                    type="button"
                    onClick={() => setCoverView('spread')}
                    className={`flex-1 min-h-[40px] rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      coverView === 'spread'
                        ? 'bg-[#181411] text-white'
                        : 'text-[#574C43] hover:text-[#181411]'
                    }`}
                  >
                    Front & Back Spread
                  </button>
                </div>
                <span className="hidden sm:inline-block px-3 text-xs font-semibold text-[#E85D04] tabular-nums whitespace-nowrap">
                  Price: ${BOOK_PRICE}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. CURIOSITY & SUSPENSE SECTION (DARK EDITORIAL BAND) */}
        <section id="mysteries" className="bg-[#141210] py-20 text-[#FAF9F7]">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="mb-12 max-w-2xl space-y-4">
              <p className="text-xs sm:text-sm font-medium text-[#F59E0B]">
                Questions From the Back Cover
                <span className="mx-2 text-white/25" aria-hidden="true">·</span>
                You will look at your dog differently tonight
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight tracking-wide text-white [text-wrap:balance]">
                What if your dog understands far more than he ever lets on?
              </h2>
              <p className="text-base leading-relaxed text-[#CFC8C0]">
                Select any question below to preview the surprising science behind everyday canine
                mysteries.
              </p>
            </div>

            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
              {/* Interactive Question Selector */}
              <div className="space-y-2.5 lg:col-span-6">
                {CURIOSITY_MYSTERIES.map((item) => {
                  const isActive = item.id === activeMystery.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveMysteryId(item.id)}
                      className={`flex w-full items-start gap-4 rounded-xl border p-4 sm:p-5 text-left transition-all duration-150 cursor-pointer ${
                        isActive
                          ? 'border-[#E85D04] bg-[#211C18] text-white'
                          : 'border-white/10 bg-[#191613] text-[#CFC8C0] hover:border-white/25 hover:text-white'
                      }`}
                    >
                      <span
                        className={`font-display text-sm font-bold tabular-nums pt-0.5 shrink-0 ${
                          isActive ? 'text-[#F97316]' : 'text-[#8C8278]'
                        }`}
                      >
                        {item.number}
                      </span>
                      <div className="space-y-1">
                        <p className="font-display text-base sm:text-lg font-semibold leading-snug">
                          {item.question}
                        </p>
                        <p className="text-xs sm:text-sm text-[#9C9288]">{item.hook}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Mystery Teaser Reveal Panel */}
              <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#1D1916] p-7 sm:p-9 lg:col-span-6">
                <div className="space-y-6">
                  <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                    <span className="text-xs font-medium text-[#F59E0B]">
                      {activeMystery.chapterRef}
                    </span>
                    <Eye className="h-5 w-5 text-[#F97316] shrink-0" aria-hidden="true" />
                  </div>

                  <h3 className="font-display text-2xl sm:text-[1.7rem] font-bold leading-snug text-white [text-wrap:balance]">
                    {activeMystery.question}
                  </h3>

                  <p className="text-base sm:text-lg leading-[1.8] text-[#DDD6CE]">
                    {activeMystery.teaserAnswer}
                  </p>
                </div>

                <div className="mt-10 border-t border-white/10 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs sm:text-sm text-[#A89F95]">
                    Unlock all experiments and full answers inside the book
                  </p>
                  <a
                    href={CHECKOUT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#E85D04] px-6 py-2.5 text-sm font-bold text-white transition-colors duration-150 hover:bg-[#D14F00] whitespace-nowrap shrink-0 tabular-nums"
                  >
                    <span>Buy Now — ${BOOK_PRICE}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. INSIDE THE BOOK & EMOTIONAL BOND STORY */}
        <section id="inside" className="mx-auto max-w-[1200px] px-6 py-20 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left: What You'll Discover (5 Pillars) */}
            <div className="space-y-8 lg:col-span-6">
              <div className="space-y-3">
                <p className="text-xs sm:text-sm font-medium text-[#E85D04]">
                  Inside, You&apos;ll Discover
                  <span className="mx-2 text-[#C9BFB4]" aria-hidden="true">·</span>
                  From ancient instincts to modern discoveries
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight text-[#181411] [text-wrap:balance]">
                  Strange facts and heartfelt truths on every page
                </h2>
                <p className="text-base leading-relaxed text-[#574C43]">
                  Every chapter turns puzzling everyday habits into moments of wonder, bringing you
                  closer than ever to the animal sharing your home.
                </p>
              </div>

              <div className="divide-y divide-[#E6E1DA] border-t border-b border-[#E6E1DA]">
                {DISCOVERY_PILLARS.map((pillar) => (
                  <div key={pillar.index} className="flex items-start gap-4 py-5">
                    <span className="font-display text-base font-extrabold text-[#E85D04] tabular-nums pt-0.5 shrink-0">
                      {pillar.index}
                    </span>
                    <div className="space-y-1">
                      <h3 className="font-display text-lg font-bold text-[#181411]">
                        {pillar.title}
                      </h3>
                      <p className="text-sm sm:text-base leading-relaxed text-[#574C43]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Doomenicoo Emotional Story & Authentic Photography */}
            <div id="story" className="space-y-6 lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#E6E1DA] bg-white">
                <div className="aspect-[4/3.6] w-full overflow-hidden bg-[#F3EFEA]">
                  <ResilientImage
                    src={BOOK_ASSETS.bondingPhoto}
                    alt="Warm moment of companionship between Doomenicoo the golden Labrador and his owner on the sofa"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-8 space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border border-[#E6E1DA] bg-[#FAF9F7]">
                      <ResilientImage
                        src={BOOK_ASSETS.doomenicooAvatar}
                        alt="Official portrait of Doomenicoo"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#181411]">
                        Meet Doomenicoo — The Dog Who Inspired It All
                      </h3>
                      <p className="text-xs sm:text-sm text-[#6B5F55]">
                        <span>@doomenicoo</span>
                        <span className="mx-2" aria-hidden="true">·</span>
                        <span>The Beloved Dog on Instagram</span>
                      </p>
                    </div>
                  </div>

                  <p className="text-base leading-[1.75] text-[#4A4038]">
                    This book began with one quiet evening on the sofa. One long, expressive look
                    from Doomenicoo sparked a simple question: &ldquo;How much intelligence, memory,
                    and emotion is hiding behind the silent eyes watching us every day?&rdquo;
                  </p>
                  <p className="text-sm sm:text-base leading-[1.75] text-[#574C43]">
                    If you have ever looked at your dog and wished you could understand every silent
                    message he sends, this book was written for the two of you.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. READER PROOF & CONTIGUOUS PURCHASE MODULE */}
        <section id="reviews" className="border-t border-[#E6E1DA] bg-[#F3EFEA] py-20">
          <div className="mx-auto max-w-[1200px] px-6 space-y-16">
            {/* Reader Testimonials */}
            <div className="space-y-8">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs sm:text-sm font-medium text-[#E85D04]">
                  Early Reader Stories
                  <span className="mx-2 text-[#C9BFB4]" aria-hidden="true">·</span>
                  Real transformations after reading
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#181411] [text-wrap:balance]">
                  How this book changed the way owners see their dogs
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {READER_TESTIMONIALS.map((review) => (
                  <article
                    key={review.name}
                    className="flex flex-col justify-between rounded-2xl border border-[#E6E1DA] bg-white p-6 sm:p-7"
                  >
                    <p className="text-base leading-[1.75] text-[#3D352E]">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                    <div className="mt-6 border-t border-[#F1EDE7] pt-4 space-y-1">
                      <p className="font-display text-base font-bold text-[#181411]">
                        {review.name}
                      </p>
                      <p className="text-xs text-[#6B5F55]">{review.role}</p>
                      <p className="pt-1 text-xs font-semibold text-[#E85D04]">{review.outcome}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Contiguous Final Purchase Module */}
            <div
              id="buy"
              className="rounded-2xl border border-[#E6E1DA] bg-white p-6 sm:p-10 lg:p-12"
            >
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                {/* Book Visual */}
                <div className="lg:col-span-5">
                  <div className="overflow-hidden rounded-xl border border-[#E6E1DA] bg-[#F3EFEA]">
                    <ResilientImage
                      src={BOOK_ASSETS.cover3D}
                      alt="Your Dog Is Watching You digital edition book mockup"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                {/* Purchase Controls */}
                <div className="space-y-6 lg:col-span-7">
                  <div className="space-y-2">
                    <p className="text-xs sm:text-sm font-medium text-[#6B5F55]">
                      Infinite Press · Instant Digital Access · {DIGITAL_EDITION.title}
                    </p>
                    <div className="flex flex-wrap items-baseline justify-between gap-4">
                      <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#181411]">
                        Get Your Copy of Your Dog Is Watching You
                      </h2>
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-display text-3xl sm:text-4xl font-extrabold text-[#E85D04] tabular-nums">
                          ${BOOK_PRICE}
                        </span>
                        <span className="text-sm text-[#6B5F55]">USD</span>
                      </div>
                    </div>
                    <p className="text-sm sm:text-base leading-relaxed text-[#574C43]">
                      {DIGITAL_EDITION.subtitle}. {DIGITAL_EDITION.formatSpecs}.
                    </p>
                  </div>

                  {/* Key Promises */}
                  <ul className="grid grid-cols-1 gap-3 text-sm text-[#3D352E] sm:grid-cols-2">
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-[#E85D04] shrink-0" aria-hidden="true" />
                      <span>Complete 214-page book featuring Doomenicoo</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-[#E85D04] shrink-0" aria-hidden="true" />
                      <span>Instant PDF & EPUB download to any device</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-[#E85D04] shrink-0" aria-hidden="true" />
                      <span>Fast, secure checkout via Whop</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-[#E85D04] shrink-0" aria-hidden="true" />
                      <span>30-day unconditional money-back guarantee</span>
                    </li>
                  </ul>

                  {/* Primary Buy CTA */}
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <a
                      href={CHECKOUT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[52px] flex-1 sm:flex-initial items-center justify-center gap-2.5 rounded-lg bg-[#E85D04] px-8 py-3.5 text-base font-bold text-white transition-all duration-150 hover:bg-[#D14F00] active:scale-[0.98] whitespace-nowrap tabular-nums"
                    >
                      <span>Buy Now — ${BOOK_PRICE}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setModalMode('spread')}
                      className="inline-flex min-h-[52px] items-center justify-center rounded-lg border border-[#DCD5CC] bg-white px-5 py-3.5 text-sm font-semibold text-[#181411] transition-colors hover:border-[#181411] whitespace-nowrap cursor-pointer"
                    >
                      Preview Back Cover
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* QUIET FOOTER */}
      <footer className="border-t border-[#E6E1DA] bg-[#FAF9F7] py-10">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="font-display text-base font-extrabold text-[#181411]">
              Doomenicoo · Infinite Press
            </p>
            <p className="text-xs text-[#6B5F55]">
              <span>Your Dog Is Watching You</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>@doomenicoo</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>doomenicoo.store</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#574C43]">
            <a href="#mysteries" className="hover:text-[#181411] whitespace-nowrap">
              Mysteries
            </a>
            <a href="#inside" className="hover:text-[#181411] whitespace-nowrap">
              Inside the Book
            </a>
            <a href="#story" className="hover:text-[#181411] whitespace-nowrap">
              Doomenicoo
            </a>
            <a
              href={CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#E85D04] hover:underline whitespace-nowrap tabular-nums"
            >
              Buy Now (${BOOK_PRICE})
            </a>
          </div>
        </div>
      </footer>

      <ExcerptModal
        mode={modalMode}
        onClose={() => setModalMode(null)}
      />
    </div>
  );
}

import { CHECKOUT_URL } from '../data/bookContent';

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E6E1DA] bg-[#FAF9F7]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
        <a
          href="#top"
          className="font-display text-xl font-extrabold tracking-tight text-[#181411] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E85D04]"
        >
          Doomenicoo
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#574C43]"
        >
          <a
            href="#mysteries"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#181411] hover:underline underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E85D04]"
          >
            Mysteries
          </a>
          <a
            href="#inside"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#181411] hover:underline underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E85D04]"
          >
            Inside the Book
          </a>
          <a
            href="#story"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#181411] hover:underline underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E85D04]"
          >
            Doomenicoo
          </a>
          <a
            href="#reviews"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#181411] hover:underline underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E85D04]"
          >
            Reviews
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href={CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#E85D04] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#D14F00] active:scale-[0.98] whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181411]"
          >
            Buy Now — $19
          </a>
        </div>
      </div>
    </header>
  );
}

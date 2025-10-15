import { memo } from "react";

type HeaderProps = {
  onMenuClick?: () => void;
};

const Header = memo(function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-14 items-center gap-3 px-3 sm:h-16 sm:px-4 md:px-6">
        {/* Mobile menu */}
        <button
          className="btn btn-ghost h-9 w-9 p-0 lg:hidden"
          aria-label="Open menu"
          onClick={onMenuClick}
        >
          ☰
        </button>

        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-100 text-brand-700 shadow-soft">
            M
          </div>
          <div className="text-base font-semibold text-slate-800">
            MornGPT
          </div>
        </div>

        {/* Center title */}
        <div className="mx-auto hidden truncate text-center text-sm font-medium text-slate-600 sm:block">
          Welcome to MornGPT
        </div>

        {/* Right controls */}
        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <button className="btn btn-muted h-9 px-3">
            🌐 Language
          </button>
          <button className="btn btn-blue h-9 px-3">
            Log in
          </button>
        </div>
      </div>
    </header>
  );
});

export default Header;

import { memo, useEffect } from "react";

type SidebarProps = {
  className?: string;
  mobile?: boolean;
  open?: boolean;
  onClose?: () => void;
};

const Sidebar = memo(function Sidebar({
  className,
  mobile,
  open,
  onClose
}: SidebarProps) {
  useEffect(() => {
    if (!mobile) return;
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, mobile]);

  const content = (
    <div className={`flex h-full w-80 flex-col bg-white ${className || ''}`}>
      <div className="flex items-center justify-between p-4 lg:hidden">
        <div className="text-lg font-semibold">MornGPT</div>
        <button
          className="btn btn-muted"
          onClick={onClose}
          aria-label="Close sidebar"
        >
          ✕
        </button>
      </div>

      <div className="p-4 lg:p-6 border-b border-slate-200">
        <button className="btn btn-blue w-full">
          ＋ New Chat
        </button>
      </div>

      <div className="p-4 lg:p-6 border-b border-slate-200">
        <div className="relative">
          <input
            type="text"
            placeholder="Search"
            className="w-full rounded-xl border border-slate-200 bg-base-50 py-2 pl-9 pr-3 text-sm outline-none transition focus:border-brand-400 focus:bg-white"
          />
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            🔍
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 lg:p-6 hide-scrollbar">
        <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
          General
        </div>
        <button className="w-full rounded-xl bg-base-100 p-3 text-left transition hover:bg-base-200">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
              💬
            </span>
            <div className="min-w-0">
              <div className="truncate text-sm font-medium">
                Welcome Chat
              </div>
              <div className="truncate text-xs text-slate-500">
                Start your conversation
              </div>
            </div>
          </div>
        </button>
      </div>

      <div className="border-t border-slate-200 p-4 lg:p-6">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-base-200" />
          <div className="min-w-0">
            <div className="truncate text-sm font-medium">Guest</div>
            <div className="truncate text-xs text-slate-500">Not signed in</div>
          </div>
        </div>
      </div>
    </div>
  );

  if (!mobile) return content;

  return (
    <div
      className={`fixed inset-0 z-40 lg:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}
      aria-hidden={!open}
    >
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/30 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
        onClick={onClose}
      />
      {/* Drawer */}
      <div
        className={`absolute left-0 top-0 h-full w-80 bg-white shadow-2xl transition-transform ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        {content}
      </div>
    </div>
  );
});

export default Sidebar;

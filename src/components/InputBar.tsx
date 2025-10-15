import { memo, useMemo, useRef, useState } from "react";

const quickActions = [
  { key: "deep", label: "Deep Thinking" },
  { key: "creative", label: "Creative Ideas" },
  { key: "analyze", label: "Analyze" },
  { key: "solve", label: "Problem Solve" }
];

const InputBar = memo(function InputBar() {
  const [value, setValue] = useState("");
  const [sending, setSending] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  const canSend = useMemo(() => value.trim().length > 0 && !sending, [value, sending]);

  const onSubmit = async () => {
    if (!canSend) return;
    setSending(true);
    // Simulate submit delay
    await new Promise((r) => setTimeout(r, 300));
    setValue("");
    setSending(false);
    inputRef.current?.focus();
  };

  const onQuick = (label: string) => {
    setValue((v) => (v ? `${v}\n${label}: ` : `${label}: `));
    inputRef.current?.focus();
  };

  return (
    <div className="safe-bottom sticky bottom-0 z-20 border-t border-slate-200 bg-white/85 backdrop-blur">
      <div className="mx-auto max-w-4xl px-3 py-2 sm:px-4 sm:py-3 md:px-6">
        {/* Quick actions - responsive, touch-friendly */}
        <div className="mb-2 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-2">
          {quickActions.map((qa) => (
            <button
              key={qa.key}
              className="btn btn-muted h-11 min-h-11 w-full justify-center sm:w-auto"
              onClick={() => onQuick(qa.label)}
            >
              {qa.label}
            </button>
          ))}
        </div>

        {/* Input row */}
        <div className="surface relative flex items-end gap-2 p-2 sm:p-3">
          <button className="btn btn-muted h-11 min-h-11 px-3">
            🗂 Upload
          </button>

          <textarea
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Send a message..."
            rows={1}
            className="max-h-40 min-h-11 w-full resize-none rounded-xl border border-transparent bg-base-50 px-3 py-2 text-sm outline-none transition focus:border-brand-300 focus:bg-white"
            onKeyDown={(e) => {
              if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                e.preventDefault();
                onSubmit();
              }
            }}
          />

          <button
            className={`btn h-11 min-h-11 px-4 ${canSend ? "btn-blue" : "btn-muted opacity-60"}`}
            onClick={onSubmit}
            disabled={!canSend}
            aria-disabled={!canSend}
            title="Send (Ctrl/Cmd + Enter)"
          >
            {sending ? "Sending..." : "Send"}
          </button>
        </div>

        {/* Helper text */}
        <div className="mt-2 text-center text-xs text-slate-500">
          Press <kbd className="rounded bg-slate-100 px-1 py-0.5 text-[11px]">Ctrl/Cmd</kbd> + <kbd className="rounded bg-slate-100 px-1 py-0.5 text-[11px]">Enter</kbd> to send
        </div>
      </div>
    </div>
  );
});

export default InputBar;
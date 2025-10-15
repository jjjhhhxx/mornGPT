import { memo } from "react";

const tips = [
  { label: "Be specific about your goals" },
  { label: "Choose specialized MornGPT models" },
  { label: "Upload files with 🖋" },
  { label: "Use Ctrl/Cmd + Enter" }
];

const ChatMain = memo(function ChatMain() {
  return (
    <main className="flex-1 overflow-y-auto hide-scrollbar">
      <div className="mx-auto flex max-w-4xl flex-col items-center px-4 pb-28 pt-8 sm:pt-12 md:pt-16 lg:pb-36">
        {/* Welcome Card */}
        <div className="surface w-full text-center p-6 sm:p-8 md:p-10">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            MornGPT
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Advanced AI models at your fingertips
          </p>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {tips.map((t) => (
              <button
                key={t.label}
                className="btn btn-ghost w-full justify-start gap-2 rounded-xl border border-slate-200 bg-white text-left hover:border-brand-200 hover:bg-brand-50"
              >
                <span className="text-brand-600">●</span>
                <span className="truncate">{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Placeholder conversation area */}
        <div className="mt-6 w-full space-y-4">
          <div className="mx-auto h-20 max-w-xl rounded-2xl border border-dashed border-slate-200 bg-white/60" />
          <div className="mx-auto h-20 max-w-xl rounded-2xl border border-dashed border-slate-200 bg-white/60" />
        </div>
      </div>
    </main>
  );
});

export default ChatMain;

import { useCallback, useMemo, useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import ChatMain from "./components/ChatMain";
import InputBar from "./components/InputBar";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = useCallback(() => setSidebarOpen((v) => !v), []);
  const closeSidebar = useCallback(() => setSidebarOpen(false), []);

  const sidebarProps = useMemo(
    () => ({ open: sidebarOpen, onClose: closeSidebar }),
    [sidebarOpen, closeSidebar]
  );

  return (
    <div
      className="min-h-[calc(var(--vh)*100)] bg-base-50 text-slate-800"
      style={{}}
    >
      <div className="mx-auto flex h-[calc(var(--vh)*100)] max-w-[2000px]">
        {/* Sidebar */}
        <Sidebar className="hidden lg:flex w-80 shrink-0 border-r border-slate-200 bg-white" />
        {/* Mobile Drawer */}
        <Sidebar
          {...sidebarProps}
          className="lg:hidden"
          mobile
        />

        {/* Main column */}
        <div className="flex min-w-0 flex-1 flex-col">
          <Header onMenuClick={toggleSidebar} />
          <ChatMain />
          <InputBar />
        </div>
      </div>
    </div>
  );
}

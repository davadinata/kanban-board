import { Menu } from 'lucide-react';



export default function Header() {
  return (
    <header className="bg-black border-b border-slate-800 sticky top-0 z-10 backdrop-blur-smS dark:bg-opacity-95">
      <div className="flex items-center justify-between px-6 py-3">
        {/* Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <h1 className="text-xl font-bold text-white">
            Doxa Board
            </h1>
            <p className="text-xs text-slate-400">
            Manage and track your tasks efficiently
            </p>
          </div>
        </div>

      </div>
    </header>
  );
}
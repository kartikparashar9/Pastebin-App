import { Link } from "react-router-dom";
import { Code2, Plus } from "lucide-react";

function Navbar() {
  return (
    <nav className="w-full border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="rounded-lg bg-indigo-600 p-2 text-white">
            <Code2 size={20} />
          </div>

          <span className="text-xl font-bold tracking-tight text-slate-900">
            Pastebin
          </span>
        </Link>

        {/* Create Paste Button */}
        <Link
          to="/"
          className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          <Plus size={18} />
          Create Paste
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;

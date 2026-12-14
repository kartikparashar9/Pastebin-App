import { Copy, FileText } from "lucide-react";
import toast from "react-hot-toast";

function PasteContent({ content }) {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      toast.success("Content copied!");
    } catch {
      toast.error("Unable to copy content.");
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <FileText size={17} />
          Paste content
        </div>

        <button
          onClick={handleCopy}
          className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
        >
          <Copy size={14} />
          Copy
        </button>
      </div>

      <pre className="overflow-x-auto whitespace-pre-wrap break-words p-5 font-mono text-sm leading-7 text-slate-800">
        {content}
      </pre>
    </div>
  );
}

export default PasteContent;

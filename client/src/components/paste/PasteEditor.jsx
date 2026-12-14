import { FileText } from "lucide-react";

function PasteEditor({ content, setContent }) {
  return (
    <div className="w-full">
      <div className="mb-3 flex items-center justify-between">
        <label
          htmlFor="paste-content"
          className="flex items-center gap-2 text-sm font-semibold text-slate-700"
        >
          <FileText size={17} />
          Your content
        </label>

        <span className="text-xs text-slate-500">
          {content.length} characters
        </span>
      </div>

      <textarea
        id="paste-content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write or paste your text here..."
        rows={14}
        spellCheck={false}
        className="w-full resize-y rounded-xl border border-slate-200 bg-white p-5 font-mono text-sm leading-7 text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
      />

      <p className="mt-2 text-xs text-slate-500">
        Your text will be stored securely and accessible through a unique link.
      </p>
    </div>
  );
}

export default PasteEditor;

import { Clock, Eye } from "lucide-react";

function PasteSettings({ ttl, setTtl, maxViews, setMaxViews }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      {/* Expiration Time */}
      <div>
        <label
          htmlFor="ttl"
          className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700"
        >
          <Clock size={17} />
          Expiration time
        </label>

        <input
          id="ttl"
          type="number"
          min="1"
          value={ttl}
          onChange={(e) => setTtl(e.target.value)}
          placeholder="e.g. 3600 seconds"
          className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
        />

        <p className="mt-2 text-xs text-slate-500">
          Leave empty for no expiration.
        </p>
      </div>

      {/* Maximum Views */}
      <div>
        <label
          htmlFor="maxViews"
          className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700"
        >
          <Eye size={17} />
          Maximum views
        </label>

        <input
          id="maxViews"
          type="number"
          min="1"
          value={maxViews}
          onChange={(e) => setMaxViews(e.target.value)}
          placeholder="e.g. 5 views"
          className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
        />

        <p className="mt-2 text-xs text-slate-500">
          Leave empty for unlimited views.
        </p>
      </div>
    </div>
  );
}

export default PasteSettings;

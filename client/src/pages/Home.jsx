import { useState } from "react";
import { Link } from "react-router-dom";
import { Copy, ExternalLink, Plus, Sparkles } from "lucide-react";
import toast from "react-hot-toast";

import PasteEditor from "../components/paste/PasteEditor";
import PasteSettings from "../components/paste/PasteSettings";
import { createPaste } from "../services/paste.api";

function Home() {
  const [content, setContent] = useState("");
  const [ttl, setTtl] = useState("");
  const [maxViews, setMaxViews] = useState("");
  const [loading, setLoading] = useState(false);
  const [createdUrl, setCreatedUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!content.trim()) {
      toast.error("Please enter some content.");
      return;
    }

    if (ttl !== "" && (!Number.isInteger(Number(ttl)) || Number(ttl) <= 0)) {
      toast.error("Expiration time must be a positive integer.");
      return;
    }

    if (
      maxViews !== "" &&
      (!Number.isInteger(Number(maxViews)) || Number(maxViews) <= 0)
    ) {
      toast.error("Maximum views must be a positive integer.");
      return;
    }

    try {
      setLoading(true);
      setCreatedUrl("");

      const pasteData = {
        content,
        ...(ttl !== "" && { ttl: Number(ttl) }),
        ...(maxViews !== "" && { maxViews: Number(maxViews) }),
      };

      const response = await createPaste(pasteData);

      const shareUrl = `${window.location.origin}/p/${response.data.id}`;

      setCreatedUrl(shareUrl);
      toast.success("Paste created successfully!");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create paste.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(createdUrl);
      toast.success("Link copied to clipboard!");
    } catch {
      toast.error("Unable to copy link.");
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-4xl">
        {/* Page Heading */}
        <div className="mb-8 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-600">
            <Sparkles size={14} />
            Simple text sharing
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Share text in seconds.
          </h1>

          <p className="mt-3 text-sm text-slate-500 sm:text-base">
            Create a paste, generate a unique link, and share it anywhere.
          </p>
        </div>

        {/* Create Paste Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
        >
          <PasteEditor content={content} setContent={setContent} />

          <div className="border-t border-slate-100 pt-6">
            <h2 className="mb-5 text-sm font-bold text-slate-800">
              Paste settings
            </h2>

            <PasteSettings
              ttl={ttl}
              setTtl={setTtl}
              maxViews={maxViews}
              setMaxViews={setMaxViews}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Plus size={18} />
            {loading ? "Creating paste..." : "Create Paste"}
          </button>

          {/* Created Paste Link */}
          {createdUrl && (
            <div className="rounded-xl border border-green-200 bg-green-50 p-4">
              <p className="mb-3 text-sm font-semibold text-green-800">
                Your paste is ready!
              </p>

              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  readOnly
                  value={createdUrl}
                  className="min-w-0 flex-1 rounded-lg border border-green-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none"
                />

                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex items-center justify-center gap-2 rounded-lg bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800"
                >
                  <Copy size={16} />
                  Copy link
                </button>

                <Link
                  to={`/p/${createdUrl.split("/").pop()}`}
                  className="flex items-center justify-center gap-2 rounded-lg border border-green-300 bg-white px-4 py-2 text-sm font-semibold text-green-800 hover:bg-green-100"
                >
                  <ExternalLink size={16} />
                  Open
                </Link>
              </div>
            </div>
          )}
        </form>

        <p className="mt-5 text-center text-xs text-slate-400">
          No account required. Create and share your text instantly.
        </p>
      </div>
    </main>
  );
}

export default Home;

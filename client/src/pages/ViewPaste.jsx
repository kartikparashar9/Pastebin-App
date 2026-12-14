import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Clock, Eye, FileText } from "lucide-react";
import toast from "react-hot-toast";

import { getPasteById } from "../services/paste.api";
import PasteContent from "../components/paste/PasteContent";
import Loader from "../components/common/Loader";
import ErrorMessage from "../components/common/ErrorMessage";

function ViewPaste() {
  const { id } = useParams();

  const [paste, setPaste] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    const fetchPaste = async () => {
      try {
        setLoading(true);
        setError("");
        setPaste(null);

        const response = await getPasteById(id);

        if (!ignore) {
          setPaste(response.data);
        }
      } catch (err) {
        if (!ignore) {
          const message =
            err.response?.data?.message || "Unable to load this paste.";

          setError(message);
          toast.error(message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchPaste();

    return () => {
      ignore = true;
    };
  }, [id]);

  if (loading) {
    return <Loader message="Loading your paste..." />;
  }

  if (error) {
    return <ErrorMessage title="Paste unavailable" message={error} />;
  }

  if (!paste) return null;

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-indigo-600"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Your shared paste
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            View and copy the shared text below.
          </p>
        </div>

        <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
            <Eye className="text-indigo-600" size={20} />
            <div>
              <p className="text-xs text-slate-500">Views</p>
              <p className="font-semibold text-slate-900">
                {paste.views}
                {paste.maxViews ? ` / ${paste.maxViews}` : ""}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
            <Clock className="text-indigo-600" size={20} />
            <div>
              <p className="text-xs text-slate-500">Expiration</p>
              <p className="font-semibold text-slate-900">
                {paste.expiresAt
                  ? new Date(paste.expiresAt).toLocaleString()
                  : "Never"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
            <FileText className="text-indigo-600" size={20} />
            <div>
              <p className="text-xs text-slate-500">Characters</p>
              <p className="font-semibold text-slate-900">
                {paste.content.length}
              </p>
            </div>
          </div>
        </div>

        <PasteContent content={paste.content} />
      </div>
    </main>
  );
}

export default ViewPaste;

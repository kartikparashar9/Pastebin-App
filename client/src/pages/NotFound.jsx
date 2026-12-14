import { Link } from "react-router-dom";
import { ArrowLeft, FileQuestion } from "lucide-react";

function NotFound() {
  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-slate-50 px-4">
      <div className="max-w-md text-center">
        <div className="mb-5 flex justify-center">
          <div className="rounded-2xl bg-indigo-50 p-5">
            <FileQuestion size={48} className="text-indigo-600" />
          </div>
        </div>

        <h1 className="text-6xl font-extrabold tracking-tight text-slate-900">
          404
        </h1>

        <h2 className="mt-4 text-xl font-bold text-slate-800">
          Page not found
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Sorry, the page you're looking for doesn't exist or may have been
          moved.
        </p>

        <Link
          to="/"
          className="mt-7 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          <ArrowLeft size={17} />
          Back to Home
        </Link>
      </div>
    </main>
  );
}

export default NotFound;

import { AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";

function ErrorMessage({
  title = "Something went wrong",
  message = "Unable to complete your request.",
}) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center px-4 text-center">
      <AlertCircle size={42} className="mb-4 text-red-500" />

      <h2 className="text-xl font-bold text-slate-900">{title}</h2>

      <p className="mt-2 text-sm text-slate-500">{message}</p>

      <Link
        to="/"
        className="mt-6 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
      >
        Back to Home
      </Link>
    </div>
  );
}

export default ErrorMessage;

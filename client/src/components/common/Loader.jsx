import { LoaderCircle } from "lucide-react";

function Loader({ message = "Loading..." }) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3">
      <LoaderCircle size={36} className="animate-spin text-indigo-600" />

      <p className="text-sm font-medium text-slate-500">{message}</p>
    </div>
  );
}

export default Loader;

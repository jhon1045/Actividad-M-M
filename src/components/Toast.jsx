import { Check, ListChecks } from "lucide-react";

export default function Toast({ title, kind = "success" }) {
  const isSuccess = kind === "success";
  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 animate-[slideDown_.2s_ease-out]">
      <div
        className={`flex items-center gap-2 px-5 py-3 rounded-xl shadow-lg text-white font-semibold
        ${isSuccess ? "bg-emerald-600" : "bg-sky-500"}`}
      >
        {isSuccess ? <Check size={18} /> : <ListChecks size={18} />}
        {title}
      </div>
    </div>
  );
}

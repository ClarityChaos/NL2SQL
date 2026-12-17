import { useState } from "react";
import { Copy, Check } from "lucide-react";

function SqlEditor({ sql = "", isLoading = false }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!sql) return;

    try {
      await navigator.clipboard.writeText(sql);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy SQL:", error);
    }
  };

  const lines = sql ? sql.split("\n") : [];

  return (
    <div className="w-full overflow-hidden rounded-xl border border-stone-200 bg-white">
      {/* Editor Header */}
      <div className="flex items-center justify-between border-b border-stone-200 px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-stone-800">SQL Query</span>

          <span className="rounded border border-stone-200 px-2 py-0.5 text-[11px] text-stone-500">MySQL</span>
        </div>

        <button onClick={handleCopy} disabled={!sql || isLoading} className="inline-flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs font-medium text-stone-500 transition hover:bg-stone-100 hover:text-stone-900 disabled:cursor-not-allowed disabled:opacity-40">
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      {/* Editor Body */}
      <div className="min-h-64 overflow-x-auto bg-white px-4 py-5">
        {isLoading ? (
          <div className="flex items-center gap-3 text-sm text-stone-500">
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-stone-300 border-t-stone-800" />
            Generating your query...
          </div>
        ) : sql ? (
          <div className="flex min-w-max font-mono text-[13px] leading-7">
            {/* Line Numbers */}
            <div className="mr-5 select-none text-right text-stone-300">
              {lines.map((_, index) => (
                <div key={index}>{index + 1}</div>
              ))}
            </div>

            {/* SQL Content */}
            <pre className="whitespace-pre text-stone-800">{sql}</pre>
          </div>
        ) : (
          <div className="flex min-h-52 flex-col items-center justify-center text-center">
            <p className="text-sm text-stone-500">No query generated yet.</p>
            <p className="mt-1 text-xs text-stone-400">Your SQL query will appear here once you submit a question.</p>
          </div>
        )}
      </div>

      {/* Editor Footer */}
      <div className="flex items-center justify-between border-t border-stone-200 bg-stone-50 px-5 py-2">
        <span className="text-xs text-stone-400">SQL Editor</span>

        <span className="text-xs text-stone-400">
          {lines.length} {lines.length === 1 ? "line" : "lines"}
        </span>
      </div>
    </div>
  );
}

export default SqlEditor;

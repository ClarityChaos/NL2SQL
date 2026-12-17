import { useState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import SqlEditor from "../components/SqlEditor";
import { generateSQL } from "../services/api";

function Home() {
  const [question, setQuestion] = useState("");
  const [sql, setSql] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!question.trim() || isLoading) return;

    setIsLoading(true);
    setError("");
    setSql("");

    try {
      const data = await generateSQL(question);
      setSql(data.sql);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.detail || err.message || "Something went wrong while generating SQL.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-[calc(100vh-64px)] bg-[#fafaf9] px-6 py-14">
      <div className="mx-auto max-w-4xl">
        {/* Heading */}
        <header className="mb-10">
          <p className="mb-3 text-sm font-medium text-stone-500">Query workspace</p>

          <h1 className="text-3xl font-semibold tracking-tight text-stone-900">What would you like to know?</h1>

          <p className="mt-3 max-w-2xl text-[15px] leading-7 text-stone-500">Describe a business problem or the information you're looking for. NL2SQL will turn it into a SQL query.</p>
        </header>

        {/* Input */}
        <section className="mb-10">
          <label htmlFor="business-question" className="mb-3 block text-sm font-medium text-stone-800">
            Your question
          </label>

          <div className="overflow-hidden rounded-xl border border-stone-200 bg-white transition focus-within:border-stone-400">
            <textarea
              id="business-question"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
                  handleGenerate();
                }
              }}
              placeholder="For example, find the top 10 customers by total spending..."
              rows={5}
              className="w-full resize-y bg-transparent px-5 py-4 text-[15px] leading-7 text-stone-800 outline-none placeholder:text-stone-400"
            />

            <div className="flex items-center justify-between border-t border-stone-100 px-4 py-3">
              <span className="text-xs text-stone-400">
                {question.length} characters
                <span className="mx-2">·</span>
                Ctrl + Enter to generate
              </span>

              <button onClick={handleGenerate} disabled={!question.trim() || isLoading} className="inline-flex items-center gap-2 rounded-lg bg-stone-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-stone-700 disabled:cursor-not-allowed disabled:opacity-40">
                {isLoading ? (
                  <>
                    <Loader2 size={15} className="animate-spin" />
                    Generating
                  </>
                ) : (
                  <>
                    Generate SQL
                    <ArrowRight size={15} />
                  </>
                )}
              </button>
            </div>
          </div>
        </section>

        {/* Error */}
        {error && <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

        {/* Output */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-medium text-stone-800">Generated query</h2>
            <span className="text-xs text-stone-400">MySQL</span>
          </div>

          <SqlEditor sql={sql} isLoading={isLoading} />
        </section>

        <footer className="mt-16 border-t border-stone-200 pt-5">
          <p className="text-xs text-stone-400">NL2SQL · Natural language, structured queries.</p>
        </footer>
      </div>
    </main>
  );
}

export default Home;

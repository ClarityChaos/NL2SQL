import { Database, BrainCircuit, Code2, Zap, Server, Layers, ArrowUpRight } from "lucide-react";
import { Link } from "react-router";

const technologies = [
  { name: "React", description: "Frontend interface", icon: Code2 },
  { name: "Tailwind CSS", description: "UI styling", icon: Layers },
  { name: "FastAPI", description: "Backend API", icon: Server },
  { name: "LangChain", description: "LLM orchestration", icon: BrainCircuit },
  { name: "llama.cpp", description: "Local inference", icon: Zap },
  { name: "Qwen", description: "Text-to-SQL model", icon: Database },
];

const steps = [
  {
    number: "01",
    title: "Describe your problem",
    description: "Explain what information you're looking for using everyday language. No need to write SQL manually.",
  },
  {
    number: "02",
    title: "AI processes your request",
    description: "The locally running language model interprets your request and generates a corresponding SQL query.",
  },
  {
    number: "03",
    title: "Review your query",
    description: "View and copy the generated SQL. Review it before using it with your database.",
  },
];

function About() {
  return (
    <main className="min-h-[calc(100vh-64px)] bg-[#fafaf9] px-6 py-14">
      <div className="mx-auto max-w-4xl">
        {/* Hero */}
        <section className="max-w-3xl">
          <p className="mb-4 text-sm font-medium text-stone-500">About the project</p>

          <h1 className="text-3xl font-semibold leading-tight tracking-tight text-stone-900 sm:text-4xl">Making databases easier to work with, one question at a time.</h1>

          <p className="mt-5 max-w-2xl text-[15px] leading-7 text-stone-500">NL2SQL is an AI-powered application that converts natural-language business requirements into SQL queries. It bridges the gap between understanding data and querying databases.</p>
        </section>

        {/* Problem & Solution */}
        <section className="mt-16 grid gap-10 border-y border-stone-200 py-10 md:grid-cols-2">
          <div>
            <div className="mb-4 flex items-center gap-2 text-stone-500">
              <Database size={18} />
              <span className="text-sm font-medium">The problem</span>
            </div>

            <h2 className="text-xl font-semibold text-stone-900">Data shouldn't require SQL expertise.</h2>

            <p className="mt-3 text-sm leading-7 text-stone-500">Extracting meaningful insights from databases often requires knowledge of SQL, database structures, joins, and aggregations. This creates a barrier for people who understand business requirements but aren't familiar with SQL.</p>
          </div>

          <div>
            <div className="mb-4 flex items-center gap-2 text-stone-500">
              <BrainCircuit size={18} />
              <span className="text-sm font-medium">The solution</span>
            </div>

            <h2 className="text-xl font-semibold text-stone-900">Describe what you need. Get the query.</h2>

            <p className="mt-3 text-sm leading-7 text-stone-500">NL2SQL uses a locally running language model to translate natural-language requests into SQL. Users can describe what they want to analyze and receive a generated query without writing SQL themselves.</p>
          </div>
        </section>

        {/* How it works */}
        <section className="mt-16">
          <div className="mb-8">
            <p className="mb-2 text-sm font-medium text-stone-500">The workflow</p>

            <h2 className="text-2xl font-semibold tracking-tight text-stone-900">How it works</h2>

            <p className="mt-2 text-sm text-stone-500">From a natural-language question to a SQL query in three steps.</p>
          </div>

          <div className="divide-y divide-stone-200 border-y border-stone-200">
            {steps.map((step) => (
              <div key={step.number} className="grid gap-3 py-6 sm:grid-cols-[64px_1fr]">
                <span className="font-mono text-sm text-stone-400">{step.number}</span>

                <div>
                  <h3 className="text-base font-medium text-stone-900">{step.title}</h3>

                  <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-500">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Technology Stack */}
        <section className="mt-16">
          <div className="mb-8">
            <p className="mb-2 text-sm font-medium text-stone-500">Under the hood</p>

            <h2 className="text-2xl font-semibold tracking-tight text-stone-900">Technology stack</h2>

            <p className="mt-2 text-sm text-stone-500">A combination of web technologies and locally hosted AI.</p>
          </div>

          <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
            {technologies.map((tech) => {
              const Icon = tech.icon;

              return (
                <div key={tech.name} className="flex items-center gap-4 border-b border-stone-200 py-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-stone-100 text-stone-600">
                    <Icon size={19} />
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-stone-900">{tech.name}</h3>
                    <p className="mt-1 text-xs text-stone-500">{tech.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* CTA */}
        <section className="mt-16 border-t border-stone-200 py-12">
          <h2 className="text-2xl font-semibold tracking-tight text-stone-900">Have a question for your data?</h2>

          <p className="mt-3 max-w-xl text-sm leading-7 text-stone-500">Head over to the playground, describe what you're looking for, and let NL2SQL generate the query.</p>

          <Link to="/" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-900 transition hover:text-stone-500">
            Try NL2SQL
            <ArrowUpRight size={16} />
          </Link>
        </section>

        {/* Footer */}
        <footer className="border-t border-stone-200 pt-5">
          <p className="text-xs text-stone-400">NL2SQL · Natural Language to SQL</p>
        </footer>
      </div>
    </main>
  );
}

export default About;

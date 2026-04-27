"use client";

import { useState, KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const DEMO_STACK = {
  tools: ["Vertex AI", "Firebase", "Google Cloud Run", "OpenAI embeddings", "Stripe"],
  spend: 1200,
  useCase: "AI startup building agents for small and medium businesses",
};

export default function SetupPage() {
  const router = useRouter();
  const [tools, setTools] = useState<string[]>([]);
  const [inputVal, setInputVal] = useState("");
  const [spend, setSpend] = useState("");
  const [useCase, setUseCase] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function prefillDemo() {
    setTools(DEMO_STACK.tools);
    setSpend(String(DEMO_STACK.spend));
    setUseCase(DEMO_STACK.useCase);
    setErrors({});
  }

  function addTool(name: string) {
    const trimmed = name.trim();
    if (trimmed && !tools.includes(trimmed)) {
      setTools([...tools, trimmed]);
    }
    setInputVal("");
  }

  function removeTool(tool: string) {
    setTools(tools.filter((t) => t !== tool));
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      addTool(inputVal);
    } else if (e.key === "Backspace" && inputVal === "" && tools.length > 0) {
      setTools(tools.slice(0, -1));
    }
  }

  function validate() {
    const newErrors: Record<string, string> = {};
    if (tools.length === 0) newErrors.tools = "Add at least one tool to your stack.";
    const spendNum = parseFloat(spend);
    if (!spend || isNaN(spendNum) || spendNum < 0) newErrors.spend = "Enter a valid monthly spend.";
    if (!useCase.trim()) newErrors.useCase = "Describe what your startup does.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    localStorage.setItem(
      "stackProfile",
      JSON.stringify({ tools, monthlySpend: parseFloat(spend), useCase })
    );
    router.push("/dashboard");
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-background flex flex-col items-center justify-center px-4 py-12">
      {/* Glow blobs */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -top-40 -left-40 h-80 w-80 rounded-full bg-primary-container opacity-20 blur-[100px]" />
        <div className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-secondary-container opacity-20 blur-[100px]" />
      </div>

      <div className="relative z-10 w-full max-w-xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mb-3 inline-flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-tertiary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-tertiary" />
            </span>
            <span className="text-label-caps text-tertiary font-semibold tracking-widest">ONBOARDING</span>
          </div>
          <h2 className="text-h2 font-bold text-on-surface mb-2">Configure your StackPulse</h2>
          <p className="text-body-md text-on-surface-variant">
            Tell us about your tech stack and we'll surface insights that actually matter.
          </p>
        </div>

        {/* Form card */}
        <div className="glass-card rounded-2xl p-8">
          {/* Demo prefill */}
          <button
            type="button"
            onClick={prefillDemo}
            className="w-full mb-6 flex items-center justify-center gap-2 rounded-xl border border-outline-variant/60 bg-surface-container/50 px-4 py-3 text-body-sm text-secondary hover:border-secondary/60 hover:bg-surface-container transition-all"
          >
            <span className="material-symbols-outlined text-base">auto_awesome</span>
            Use Sam&apos;s stack from the demo
          </button>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Tools input */}
            <div>
              <label className="block text-body-sm font-semibold text-on-surface mb-2">
                <span className="material-symbols-outlined text-sm align-middle mr-1 text-primary">layers</span>
                Your Tech Stack
              </label>
              <div
                className={`glow-border flex flex-wrap gap-2 rounded-xl border border-outline-variant/60 bg-surface-container/40 p-3 min-h-[52px] cursor-text transition-all ${errors.tools ? "border-error" : ""}`}
                onClick={() => document.getElementById("tool-input")?.focus()}
              >
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="inline-flex items-center gap-1 rounded-full bg-primary-container/30 border border-primary/30 px-3 py-1 text-body-sm text-primary"
                  >
                    {tool}
                    <button type="button" onClick={() => removeTool(tool)} className="ml-1 hover:text-error transition-colors">
                      <span className="material-symbols-outlined text-sm">close</span>
                    </button>
                  </span>
                ))}
                <input
                  id="tool-input"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  onKeyDown={handleKeyDown}
                  onBlur={() => { if (inputVal.trim()) addTool(inputVal); }}
                  placeholder={tools.length === 0 ? "Type a tool and press Enter (e.g. Firebase)" : "Add another…"}
                  className="flex-1 min-w-[160px] bg-transparent text-body-sm text-on-surface placeholder-on-surface-variant/50 outline-none"
                />
              </div>
              {errors.tools && <p className="mt-1 text-body-sm text-error">{errors.tools}</p>}
            </div>

            {/* Spend input */}
            <div>
              <label className="block text-body-sm font-semibold text-on-surface mb-2">
                <span className="material-symbols-outlined text-sm align-middle mr-1 text-primary">payments</span>
                Monthly Infrastructure Spend
              </label>
              <div className={`glow-border flex items-center rounded-xl border border-outline-variant/60 bg-surface-container/40 px-4 py-3 transition-all ${errors.spend ? "border-error" : ""}`}>
                <span className="text-body-md text-on-surface-variant mr-2">$</span>
                <input
                  type="number"
                  value={spend}
                  onChange={(e) => setSpend(e.target.value)}
                  placeholder="1200"
                  min="0"
                  className="flex-1 bg-transparent text-body-md text-on-surface placeholder-on-surface-variant/50 outline-none"
                />
                <span className="text-body-sm text-on-surface-variant">/mo</span>
              </div>
              {errors.spend && <p className="mt-1 text-body-sm text-error">{errors.spend}</p>}
            </div>

            {/* Use case textarea */}
            <div>
              <label className="block text-body-sm font-semibold text-on-surface mb-2">
                <span className="material-symbols-outlined text-sm align-middle mr-1 text-primary">business_center</span>
                What does your startup do?
              </label>
              <div className={`glow-border rounded-xl border border-outline-variant/60 bg-surface-container/40 transition-all ${errors.useCase ? "border-error" : ""}`}>
                <textarea
                  value={useCase}
                  onChange={(e) => setUseCase(e.target.value)}
                  placeholder="e.g. AI startup building agents for small and medium businesses"
                  rows={3}
                  className="w-full bg-transparent text-body-md text-on-surface placeholder-on-surface-variant/50 outline-none px-4 py-3 resize-none"
                />
              </div>
              {errors.useCase && <p className="mt-1 text-body-sm text-error">{errors.useCase}</p>}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="gradient-btn rounded-xl px-6 py-3.5 text-body-md font-semibold text-white flex items-center justify-center gap-2 mt-2"
            >
              <span className="material-symbols-outlined text-base">insights</span>
              Save and analyze
            </button>
          </form>
        </div>

        {/* Footer */}
        <div className="mt-6 flex items-center justify-between text-body-sm text-on-surface-variant">
          <span className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-sm text-tertiary">lock</span>
            Bank-level security
          </span>
          <Link href="#" className="hover:text-secondary transition-colors">Need help?</Link>
        </div>
      </div>
    </div>
  );
}

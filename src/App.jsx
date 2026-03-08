import { useState, useCallback, useEffect } from 'react';
import ToolSelector from './components/ToolSelector';
import GuidedForm from './components/GuidedForm';
import LivePreview from './components/LivePreview';
import PromptLibrary from './components/PromptLibrary';
import SaveModal from './components/SaveModal';
import TemplateLoader from './components/TemplateLoader';
import { getDefaultFormState, TOOLS } from './utils/templates';
import { buildPrompt, buildNegativePrompt, showsNegativePrompt } from './utils/promptBuilder';
import { loadLibrary, addPrompt, deletePrompt } from './utils/storage';

// ─── Change this passphrase to secure your app ───
const PASSPHRASE = 'uni2026';

function AuthGate({ onAuth }) {
  const [input, setInput] = useState('');
  const [error, setError] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (input === PASSPHRASE) {
      onAuth();
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent/10 border border-accent/30 mb-4">
            <svg className="w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-text">AI Prompt Generator</h1>
          <p className="text-sm text-text-dim mt-1">For Animation & CG Production</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-surface border border-border rounded-2xl p-6">
          <label className="block text-xs font-medium text-text-dim mb-2">Enter Passphrase</label>
          <input
            type="password"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Passphrase..."
            autoFocus
            className={`w-full bg-bg border rounded-lg px-4 py-3 text-sm text-text placeholder:text-text-dim/50 focus:outline-none focus:ring-2 transition ${
              error ? 'border-red-500 ring-2 ring-red-500/30' : 'border-border focus:ring-accent'
            }`}
          />
          {error && (
            <p className="text-xs text-red-400 mt-2">Incorrect passphrase. Try again.</p>
          )}
          <button
            type="submit"
            className="w-full mt-4 bg-accent hover:bg-accent-hover text-white font-medium py-2.5 rounded-lg transition cursor-pointer"
          >
            Enter
          </button>
        </form>
      </div>
    </div>
  );
}

function OutputPanel({ form, onSave, onReset }) {
  const [copied, setCopied] = useState(false);
  const prompt = buildPrompt(form);
  const negative = showsNegativePrompt(form.tool) ? buildNegativePrompt(form) : '';
  const tool = TOOLS.find((t) => t.id === form.tool);

  function handleCopy() {
    let text = prompt;
    if (negative) text += '\n\nNegative: ' + negative;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div className="flex flex-col h-full">
      <h2 className="text-sm font-semibold text-text mb-3 flex items-center gap-2">
        <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        Output
        {tool && (
          <span className={`${tool.badge} text-[10px] font-semibold px-1.5 py-0.5 rounded-full ml-1`}>
            {tool.name.split(' ')[0]}
          </span>
        )}
      </h2>

      <div className="flex-1 min-h-0 overflow-y-auto space-y-3">
        {prompt ? (
          <>
            <div>
              {negative && (
                <p className="text-[10px] font-semibold text-accent uppercase tracking-wider mb-1">Positive</p>
              )}
              <div className="bg-bg border border-border rounded-xl p-4 text-sm text-text leading-relaxed break-words select-all">
                {prompt}
              </div>
            </div>
            {negative && (
              <div>
                <p className="text-[10px] font-semibold text-red-400 uppercase tracking-wider mb-1">Negative</p>
                <div className="bg-bg border border-border rounded-xl p-4 text-sm text-text-dim leading-relaxed break-words select-all">
                  {negative}
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="flex items-center justify-center h-32 bg-bg border border-border/50 rounded-xl">
            <p className="text-xs text-text-dim/50 italic">Your prompt will appear here</p>
          </div>
        )}
      </div>

      <div className="flex gap-2 mt-4">
        <button
          onClick={handleCopy}
          disabled={!prompt}
          className="flex-1 flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white font-medium py-2 rounded-lg text-sm transition disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          {copied ? (
            <>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Copied!
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Copy
            </>
          )}
        </button>
        <button
          onClick={onSave}
          disabled={!prompt}
          className="flex items-center justify-center gap-1.5 bg-surface-alt hover:bg-surface-hover border border-border text-text font-medium px-3 py-2 rounded-lg text-sm transition disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
          Save
        </button>
        <button
          onClick={onReset}
          className="flex items-center justify-center gap-1.5 bg-surface-alt hover:bg-surface-hover border border-border text-text-dim hover:text-text font-medium px-3 py-2 rounded-lg text-sm transition cursor-pointer"
          title="Reset form"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [authed, setAuthed] = useState(false);
  const [form, setForm] = useState(getDefaultFormState());
  const [library, setLibrary] = useState(loadLibrary());
  const [showSaveModal, setShowSaveModal] = useState(false);

  useEffect(() => {
    setLibrary(loadLibrary());
  }, []);

  const handleToolChange = useCallback((toolId) => {
    setForm((prev) => ({ ...prev, tool: toolId }));
  }, []);

  const handleFormChange = useCallback((newForm) => {
    setForm(newForm);
  }, []);

  const handleTemplateLoad = useCallback((state) => {
    setForm({ ...state });
  }, []);

  const handleReset = useCallback(() => {
    setForm((prev) => ({ ...getDefaultFormState(), tool: prev.tool }));
  }, []);

  const handleSave = useCallback(
    ({ title, tags }) => {
      const prompt = buildPrompt(form);
      const negative = showsNegativePrompt(form.tool) ? buildNegativePrompt(form) : '';
      addPrompt({
        title,
        tool: form.tool,
        tags,
        promptText: prompt,
        negativePrompt: negative,
        formState: { ...form },
      });
      setLibrary(loadLibrary());
      setShowSaveModal(false);
    },
    [form]
  );

  const handleLoadFromLibrary = useCallback((prompt) => {
    if (prompt.formState) {
      setForm({ ...getDefaultFormState(), ...prompt.formState });
    }
  }, []);

  const handleDeleteFromLibrary = useCallback((id) => {
    deletePrompt(id);
    setLibrary(loadLibrary());
  }, []);

  if (!authed) {
    return <AuthGate onAuth={() => setAuthed(true)} />;
  }

  return (
    <div className="h-screen flex flex-col bg-bg">
      {/* Header */}
      <header className="shrink-0 border-b border-border bg-surface/50 backdrop-blur-sm px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-accent/10 border border-accent/30">
            <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
            </svg>
          </div>
          <div>
            <h1 className="text-sm font-bold text-text leading-tight">AI Prompt Generator</h1>
            <p className="text-[10px] text-text-dim">Animation & CG Production</p>
          </div>
        </div>
        <button
          onClick={() => setAuthed(false)}
          className="text-xs text-text-dim hover:text-text transition cursor-pointer"
        >
          Lock
        </button>
      </header>

      {/* Three-panel layout */}
      <div className="flex-1 flex min-h-0">
        {/* LEFT — Library */}
        <aside className="w-72 shrink-0 border-r border-border bg-surface-alt/50 p-3 overflow-hidden flex flex-col">
          <PromptLibrary
            library={library}
            onLoad={handleLoadFromLibrary}
            onDelete={handleDeleteFromLibrary}
          />
        </aside>

        {/* CENTER — Form + Preview */}
        <main className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Tool Selector + Template Loader row */}
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <ToolSelector value={form.tool} onChange={handleToolChange} />
            </div>
            <TemplateLoader onLoad={handleTemplateLoad} />
          </div>

          {/* Form */}
          <GuidedForm form={form} onChange={handleFormChange} />

          {/* Live Preview */}
          <LivePreview form={form} />
        </main>

        {/* RIGHT — Output */}
        <aside className="w-80 shrink-0 border-l border-border bg-surface-alt/50 p-4 flex flex-col">
          <OutputPanel
            form={form}
            onSave={() => setShowSaveModal(true)}
            onReset={handleReset}
          />
        </aside>
      </div>

      {/* Save Modal */}
      {showSaveModal && (
        <SaveModal onSave={handleSave} onClose={() => setShowSaveModal(false)} />
      )}
    </div>
  );
}

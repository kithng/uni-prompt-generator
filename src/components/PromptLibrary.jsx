import { useState, useMemo } from 'react';
import { TOOLS } from '../utils/templates';
import { exportLibrary } from '../utils/storage';

export default function PromptLibrary({ library, onLoad, onDelete }) {
  const [search, setSearch] = useState('');
  const [activeTag, setActiveTag] = useState('');
  const [confirmId, setConfirmId] = useState(null);

  const allTags = useMemo(() => {
    const tagSet = new Set();
    library.forEach((p) => p.tags?.forEach((t) => tagSet.add(t)));
    return [...tagSet].sort();
  }, [library]);

  const filtered = useMemo(() => {
    return library.filter((p) => {
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.promptText?.toLowerCase().includes(q) ||
        p.tags?.some((t) => t.toLowerCase().includes(q));
      const matchesTag = !activeTag || p.tags?.includes(activeTag);
      return matchesSearch && matchesTag;
    });
  }, [library, search, activeTag]);

  function getToolBadge(toolId) {
    const tool = TOOLS.find((t) => t.id === toolId);
    return tool ? (
      <span className={`${tool.badge} text-[10px] font-semibold px-1.5 py-0.5 rounded-full`}>
        {tool.name.split(' ')[0]}
      </span>
    ) : null;
  }

  function formatDate(iso) {
    return new Date(iso).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  }

  function handleDelete(id) {
    if (confirmId === id) {
      onDelete(id);
      setConfirmId(null);
    } else {
      setConfirmId(id);
      setTimeout(() => setConfirmId(null), 3000);
    }
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-text">Prompt Library</h2>
        {library.length > 0 && (
          <button
            onClick={exportLibrary}
            title="Export library as JSON"
            className="text-text-dim hover:text-accent transition p-1 cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </button>
        )}
      </div>

      <div className="relative mb-3">
        <svg
          className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-dim"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search prompts..."
          className="w-full bg-surface border border-border rounded-lg pl-8 pr-3 py-1.5 text-xs text-text placeholder:text-text-dim/50 focus:outline-none focus:ring-2 focus:ring-accent transition"
        />
      </div>

      {allTags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {activeTag && (
            <button
              onClick={() => setActiveTag('')}
              className="text-[10px] px-2 py-0.5 rounded-full bg-accent/20 text-accent border border-accent cursor-pointer"
            >
              Clear
            </button>
          )}
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(activeTag === tag ? '' : tag)}
              className={`text-[10px] px-2 py-0.5 rounded-full border transition cursor-pointer ${
                activeTag === tag
                  ? 'bg-accent/20 text-accent border-accent'
                  : 'bg-surface text-text-dim border-border hover:bg-surface-hover'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      <div className="flex-1 overflow-y-auto space-y-1.5 min-h-0">
        {filtered.length === 0 ? (
          <p className="text-xs text-text-dim/50 text-center py-8 italic">
            {library.length === 0 ? 'No saved prompts yet' : 'No results found'}
          </p>
        ) : (
          filtered.map((prompt) => (
            <div
              key={prompt.id}
              className="group bg-surface hover:bg-surface-hover border border-border/50 rounded-lg p-2.5 transition cursor-pointer"
              onClick={() => onLoad(prompt)}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-text truncate">{prompt.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    {getToolBadge(prompt.tool)}
                    <span className="text-[10px] text-text-dim">{formatDate(prompt.createdAt)}</span>
                  </div>
                  {prompt.tags?.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {prompt.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] px-1.5 py-0.5 rounded bg-surface-alt text-text-dim"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(prompt.id);
                  }}
                  className={`shrink-0 p-1 rounded transition opacity-0 group-hover:opacity-100 cursor-pointer ${
                    confirmId === prompt.id
                      ? 'text-red-400 bg-red-400/10'
                      : 'text-text-dim hover:text-red-400'
                  }`}
                  title={confirmId === prompt.id ? 'Click again to confirm' : 'Delete prompt'}
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

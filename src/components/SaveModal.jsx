import { useState } from 'react';

export default function SaveModal({ onSave, onClose }) {
  const [title, setTitle] = useState('');
  const [tags, setTags] = useState('');

  function handleSave() {
    if (!title.trim()) return;
    onSave({
      title: title.trim(),
      tags: tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-surface border border-border rounded-2xl shadow-2xl w-full max-w-md p-6 z-10">
        <h3 className="text-lg font-semibold mb-4">Save to Library</h3>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-text-dim mb-1.5">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Hero Reveal — Golden Hour"
              autoFocus
              className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm text-text placeholder:text-text-dim/50 focus:outline-none focus:ring-2 focus:ring-accent transition"
              onKeyDown={(e) => e.key === 'Enter' && handleSave()}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-text-dim mb-1.5">Tags (comma-separated)</label>
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="e.g. hero, cinematic, golden hour"
              className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm text-text placeholder:text-text-dim/50 focus:outline-none focus:ring-2 focus:ring-accent transition"
              onKeyDown={(e) => e.key === 'Enter' && handleSave()}
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-text-dim hover:text-text rounded-lg transition cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!title.trim()}
            className="px-4 py-2 text-sm font-medium bg-accent hover:bg-accent-hover text-white rounded-lg transition disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            Save Prompt
          </button>
        </div>
      </div>
    </div>
  );
}

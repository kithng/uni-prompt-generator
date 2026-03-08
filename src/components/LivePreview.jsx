import { TOOLS } from '../utils/templates';
import { buildPrompt, buildNegativePrompt, showsNegativePrompt } from '../utils/promptBuilder';

export default function LivePreview({ form }) {
  const tool = TOOLS.find((t) => t.id === form.tool);
  const prompt = buildPrompt(form);
  const negative = showsNegativePrompt(form.tool) ? buildNegativePrompt(form) : '';

  return (
    <div className="bg-surface border border-border rounded-xl p-4">
      <div className="flex items-center gap-2 mb-3">
        <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
        <span className="text-sm font-semibold text-text-dim">
          Live Preview — {tool?.name || 'Unknown Tool'}
        </span>
      </div>

      {prompt ? (
        <div className="space-y-3">
          <div>
            {showsNegativePrompt(form.tool) && (
              <p className="text-xs font-medium text-accent mb-1">Positive Prompt</p>
            )}
            <p className="text-sm text-text leading-relaxed bg-bg/50 rounded-lg p-3 border border-border/50 break-words">
              {prompt}
            </p>
          </div>
          {negative && (
            <div>
              <p className="text-xs font-medium text-red-400 mb-1">Negative Prompt</p>
              <p className="text-sm text-text-dim leading-relaxed bg-bg/50 rounded-lg p-3 border border-border/50 break-words">
                {negative}
              </p>
            </div>
          )}
        </div>
      ) : (
        <p className="text-sm text-text-dim/50 italic">Fill in the form above to see a live preview...</p>
      )}
    </div>
  );
}

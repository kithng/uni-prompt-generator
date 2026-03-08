import { TOOLS } from '../utils/templates';

export default function ToolSelector({ value, onChange }) {
  const selected = TOOLS.find((t) => t.id === value);

  return (
    <div className="flex items-center gap-3">
      <label className="text-sm font-medium text-text-dim whitespace-nowrap">Output Tool</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 bg-surface border border-border rounded-lg px-3 py-2 text-sm text-text focus:outline-none focus:ring-2 focus:ring-accent transition"
      >
        {TOOLS.map((tool) => (
          <option key={tool.id} value={tool.id}>
            {tool.name}
          </option>
        ))}
      </select>
      {selected && (
        <span className={`${selected.badge} text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap`}>
          {selected.name}
        </span>
      )}
    </div>
  );
}

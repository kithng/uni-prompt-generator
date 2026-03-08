import {
  CHARACTER_TYPES,
  CHARACTER_STATES,
  SETTINGS,
  MOODS,
  ART_STYLES,
  SHOT_TYPES,
  CAMERA_MOVES,
  LENS_FEELS,
  LIGHTING_OPTIONS,
  COLOR_PALETTES,
  PIPELINE_CONTEXTS,
  QUALITY_TAGS,
  NEGATIVE_PRESETS,
} from '../utils/templates';
import { showsNegativePrompt, showsCameraMove, showsMidjourneyParams } from '../utils/promptBuilder';

function SelectField({ label, value, onChange, options, placeholder }) {
  return (
    <div>
      <label className="block text-xs font-medium text-text-dim mb-1.5">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-sm text-text focus:outline-none focus:ring-2 focus:ring-accent transition"
      >
        <option value="">{placeholder || `Select ${label.toLowerCase()}...`}</option>
        {options.filter(Boolean).map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

function TextAreaField({ label, value, onChange, placeholder, rows = 2 }) {
  return (
    <div>
      <label className="block text-xs font-medium text-text-dim mb-1.5">{label}</label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-sm text-text placeholder:text-text-dim/50 focus:outline-none focus:ring-2 focus:ring-accent transition resize-none"
      />
    </div>
  );
}

function CheckboxGroup({ label, options, selected, onChange }) {
  function toggle(opt) {
    if (selected.includes(opt)) {
      onChange(selected.filter((s) => s !== opt));
    } else {
      onChange([...selected, opt]);
    }
  }

  return (
    <div>
      <label className="block text-xs font-medium text-text-dim mb-2">{label}</label>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => toggle(opt)}
            className={`text-xs px-2.5 py-1.5 rounded-lg border transition cursor-pointer ${
              selected.includes(opt)
                ? 'bg-accent/20 border-accent text-accent'
                : 'bg-surface border-border text-text-dim hover:bg-surface-hover'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

function SectionDivider({ title }) {
  return (
    <div className="flex items-center gap-3 pt-2">
      <span className="text-xs font-semibold text-accent uppercase tracking-wider">{title}</span>
      <div className="flex-1 h-px bg-border" />
    </div>
  );
}

export default function GuidedForm({ form, onChange }) {
  function update(key, value) {
    onChange({ ...form, [key]: value });
  }

  return (
    <div className="space-y-4">
      <SectionDivider title="Subject" />
      <div className="grid grid-cols-2 gap-3">
        <SelectField
          label="Character Type"
          value={form.characterType}
          onChange={(v) => update('characterType', v)}
          options={CHARACTER_TYPES}
        />
        <SelectField
          label="Character State"
          value={form.characterState}
          onChange={(v) => update('characterState', v)}
          options={CHARACTER_STATES}
        />
      </div>
      <TextAreaField
        label="Subject Description (free text)"
        value={form.subjectFreeText}
        onChange={(v) => update('subjectFreeText', v)}
        placeholder="Describe your subject in detail..."
      />

      <SectionDivider title="Setting & Atmosphere" />
      <div className="grid grid-cols-2 gap-3">
        <SelectField
          label="Setting / Environment"
          value={form.setting}
          onChange={(v) => update('setting', v)}
          options={SETTINGS}
        />
        <SelectField
          label="Mood / Atmosphere"
          value={form.mood}
          onChange={(v) => update('mood', v)}
          options={MOODS}
        />
      </div>
      <TextAreaField
        label="Setting Override (free text)"
        value={form.settingFreeText}
        onChange={(v) => update('settingFreeText', v)}
        placeholder="Override setting with custom description..."
        rows={1}
      />

      <SectionDivider title="Art Style" />
      <SelectField
        label="Art Style"
        value={form.artStyle}
        onChange={(v) => update('artStyle', v)}
        options={ART_STYLES}
      />

      <SectionDivider title="Camera" />
      <div className={`grid ${showsCameraMove(form.tool) ? 'grid-cols-3' : 'grid-cols-2'} gap-3`}>
        <SelectField
          label="Shot Type"
          value={form.shotType}
          onChange={(v) => update('shotType', v)}
          options={SHOT_TYPES}
        />
        {showsCameraMove(form.tool) && (
          <SelectField
            label="Camera Move"
            value={form.cameraMove}
            onChange={(v) => update('cameraMove', v)}
            options={CAMERA_MOVES}
          />
        )}
        <SelectField
          label="Lens Feel"
          value={form.lensFeel}
          onChange={(v) => update('lensFeel', v)}
          options={LENS_FEELS}
        />
      </div>

      <SectionDivider title="Lighting & Color" />
      <div className="grid grid-cols-2 gap-3">
        <SelectField
          label="Lighting"
          value={form.lighting}
          onChange={(v) => update('lighting', v)}
          options={LIGHTING_OPTIONS}
        />
        <SelectField
          label="Color Palette"
          value={form.colorPalette}
          onChange={(v) => update('colorPalette', v)}
          options={COLOR_PALETTES}
        />
      </div>

      <SectionDivider title="Production Context" />
      <SelectField
        label="Pipeline Context"
        value={form.pipelineContext}
        onChange={(v) => update('pipelineContext', v)}
        options={PIPELINE_CONTEXTS}
      />

      <SectionDivider title="Quality & Render" />
      <CheckboxGroup
        label="Quality Tags"
        options={QUALITY_TAGS}
        selected={form.qualityTags}
        onChange={(v) => update('qualityTags', v)}
      />

      {showsMidjourneyParams(form.tool) && (
        <>
          <SectionDivider title="Midjourney Parameters" />
          <div className="grid grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-medium text-text-dim mb-1.5">Aspect Ratio</label>
              <select
                value={form.aspectRatio}
                onChange={(e) => update('aspectRatio', e.target.value)}
                className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-sm text-text focus:outline-none focus:ring-2 focus:ring-accent transition"
              >
                <option value="16:9">16:9</option>
                <option value="9:16">9:16</option>
                <option value="1:1">1:1</option>
                <option value="4:3">4:3</option>
                <option value="3:2">3:2</option>
                <option value="21:9">21:9</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-text-dim mb-1.5">Version</label>
              <select
                value={form.mjVersion}
                onChange={(e) => update('mjVersion', e.target.value)}
                className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-sm text-text focus:outline-none focus:ring-2 focus:ring-accent transition"
              >
                <option value="6">v6</option>
                <option value="6.1">v6.1</option>
                <option value="5.2">v5.2</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-text-dim mb-1.5">Style</label>
              <select
                value={form.mjStyle}
                onChange={(e) => update('mjStyle', e.target.value)}
                className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-sm text-text focus:outline-none focus:ring-2 focus:ring-accent transition"
              >
                <option value="raw">raw</option>
                <option value="scenic">scenic</option>
                <option value="cute">cute</option>
                <option value="expressive">expressive</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-text-dim mb-1.5">Quality</label>
              <select
                value={form.mjQuality}
                onChange={(e) => update('mjQuality', e.target.value)}
                className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-sm text-text focus:outline-none focus:ring-2 focus:ring-accent transition"
              >
                <option value="0.25">0.25</option>
                <option value="0.5">0.5</option>
                <option value="1">1</option>
                <option value="2">2</option>
              </select>
            </div>
          </div>
        </>
      )}

      {showsNegativePrompt(form.tool) && (
        <>
          <SectionDivider title="Negative Prompt" />
          <CheckboxGroup
            label="Exclude Presets"
            options={NEGATIVE_PRESETS}
            selected={form.negativePresets}
            onChange={(v) => update('negativePresets', v)}
          />
          <TextAreaField
            label="Custom Negative Prompt"
            value={form.negativeText}
            onChange={(v) => update('negativeText', v)}
            placeholder="Additional things to exclude..."
            rows={2}
          />
        </>
      )}
    </div>
  );
}

function compact(...parts) {
  return parts.filter(Boolean).join(', ');
}

function buildSubject(form) {
  const parts = [];
  if (form.characterType) parts.push(form.characterType.toLowerCase());
  if (form.characterState) parts.push(form.characterState.toLowerCase());
  if (form.subjectFreeText) parts.push(form.subjectFreeText);
  return parts.join(' ') || '';
}

function buildQualityString(tags) {
  return tags.length > 0 ? tags.join(', ').toLowerCase() : '';
}

export function buildPrompt(form) {
  const subject = buildSubject(form);
  const setting = form.settingFreeText || form.setting;
  const mood = form.mood;
  const artStyle = form.artStyle;
  const shotType = form.shotType;
  const cameraMove = form.cameraMove;
  const lensFeel = form.lensFeel;
  const lighting = form.lighting;
  const colorPalette = form.colorPalette;
  const pipeline = form.pipelineContext;
  const quality = buildQualityString(form.qualityTags);

  switch (form.tool) {
    case 'midjourney':
      return buildMidjourney(subject, setting, mood, artStyle, shotType, lensFeel, lighting, colorPalette, quality, pipeline, form);

    case 'kling':
      return buildKling(subject, setting, mood, artStyle, shotType, cameraMove, lensFeel, lighting, colorPalette, quality, pipeline, form);

    case 'runway':
    case 'pika':
      return buildRunwayPika(subject, setting, mood, artStyle, shotType, cameraMove, lighting, colorPalette, quality, form);

    case 'sd':
    case 'comfyui':
      return buildSD(subject, setting, mood, artStyle, shotType, lighting, colorPalette, quality, form);

    case 'firefly':
      return buildFirefly(subject, setting, mood, artStyle, shotType, lighting, colorPalette, quality);

    default:
      return compact(subject, setting, mood, artStyle, shotType, lighting, colorPalette, quality);
  }
}

function buildMidjourney(subject, setting, mood, artStyle, shotType, lensFeel, lighting, colorPalette, quality, pipeline, form) {
  const mainParts = compact(subject, setting ? `in ${setting}` : '', mood, artStyle, shotType ? `${shotType} shot` : '', lensFeel ? `${lensFeel} lens` : '', lighting ? `${lighting} lighting` : '', colorPalette ? `${colorPalette} color palette` : '', quality, pipeline);

  const params = [];
  if (form.aspectRatio) params.push(`--ar ${form.aspectRatio}`);
  if (form.mjVersion) params.push(`--v ${form.mjVersion}`);
  if (form.mjStyle) params.push(`--style ${form.mjStyle}`);
  if (form.mjQuality) params.push(`--q ${form.mjQuality}`);

  const negParts = [];
  if (form.negativePresets?.length > 0) negParts.push(...form.negativePresets);
  if (form.negativeText) negParts.push(form.negativeText);
  if (negParts.length > 0) params.push(`--no ${negParts.join(', ')}`);

  return mainParts + (params.length > 0 ? ' ' + params.join(' ') : '');
}

function buildKling(subject, setting, mood, artStyle, shotType, cameraMove, lensFeel, lighting, colorPalette, quality, pipeline, form) {
  const lines = [];
  if (setting) lines.push(`Scene: ${setting}.`);
  if (subject) lines.push(`Subject: ${subject}${form.characterState ? ` (${form.characterState.toLowerCase()})` : ''}.`);
  if (cameraMove || shotType) {
    const camParts = [cameraMove, shotType ? `${shotType} shot` : ''].filter(Boolean).join(', ');
    lines.push(`Camera: ${camParts}.`);
  }
  if (lighting) lines.push(`Lighting: ${lighting}.`);
  if (mood) lines.push(`Mood: ${mood}.`);
  if (artStyle) lines.push(`Style: ${artStyle}.`);
  if (colorPalette) lines.push(`Color: ${colorPalette}.`);
  if (quality) lines.push(`Quality: ${quality}.`);
  if (pipeline) lines.push(`Context: ${pipeline}.`);
  return lines.join(' ');
}

function buildRunwayPika(subject, setting, mood, artStyle, shotType, cameraMove, lighting, colorPalette, quality, form) {
  return compact(
    subject,
    form.characterState ? form.characterState.toLowerCase() : '',
    cameraMove ? `${cameraMove} camera movement` : '',
    shotType ? `${shotType} shot` : '',
    lighting ? `${lighting} lighting` : '',
    mood ? `${mood} atmosphere` : '',
    artStyle,
    colorPalette ? `${colorPalette} palette` : '',
    setting ? `set in ${setting}` : '',
    quality ? `cinematic ${quality}` : 'cinematic'
  );
}

function buildSD(subject, setting, mood, artStyle, shotType, lighting, colorPalette, quality, form) {
  const positive = compact(
    subject,
    setting,
    mood,
    artStyle,
    shotType ? `${shotType} shot` : '',
    lighting ? `${lighting} lighting` : '',
    colorPalette ? `${colorPalette} palette` : '',
    quality
  );

  return positive;
}

export function buildNegativePrompt(form) {
  const parts = [];
  if (form.negativePresets?.length > 0) parts.push(...form.negativePresets);
  if (form.negativeText) parts.push(form.negativeText);
  return parts.join(', ');
}

function buildFirefly(subject, setting, mood, artStyle, shotType, lighting, colorPalette, quality) {
  const parts = [];
  parts.push(`A ${artStyle || 'photorealistic'} image`);
  if (subject) parts.push(`of ${subject}`);
  if (setting) parts.push(`in ${setting}`);
  parts.push('.');
  const desc = [];
  if (mood) desc.push(`The scene has a ${mood.toLowerCase()} atmosphere`);
  if (lighting) desc.push(`with ${lighting.toLowerCase()} lighting`);
  if (colorPalette) desc.push(`and a ${colorPalette.toLowerCase()} color palette`);
  if (desc.length > 0) parts.push(desc.join(' ') + '.');
  if (shotType) parts.push(`Shot as a ${shotType.toLowerCase()} shot.`);
  if (quality) parts.push(`Rendered with ${quality}.`);
  return parts.join(' ');
}

export function showsNegativePrompt(toolId) {
  return ['sd', 'comfyui', 'midjourney'].includes(toolId);
}

export function showsCameraMove(toolId) {
  return ['kling', 'runway', 'pika'].includes(toolId);
}

export function showsMidjourneyParams(toolId) {
  return toolId === 'midjourney';
}

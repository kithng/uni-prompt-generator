export const TOOLS = [
  { id: 'kling', name: 'Kling AI', badge: 'tool-badge-kling' },
  { id: 'midjourney', name: 'Midjourney v6', badge: 'tool-badge-midjourney' },
  { id: 'runway', name: 'Runway Gen-3', badge: 'tool-badge-runway' },
  { id: 'sd', name: 'Stable Diffusion (AUTOMATIC1111)', badge: 'tool-badge-sd' },
  { id: 'comfyui', name: 'ComfyUI', badge: 'tool-badge-comfyui' },
  { id: 'firefly', name: 'Adobe Firefly', badge: 'tool-badge-firefly' },
  { id: 'pika', name: 'Pika Labs', badge: 'tool-badge-pika' },
];

export const CHARACTER_TYPES = [
  '', 'Hero', 'Villain', 'Creature', 'Crowd', 'Object', 'Environment', 'Abstract',
];

export const CHARACTER_STATES = [
  '', 'Idle', 'Running', 'Fighting', 'Flying', 'Emoting', 'Interacting',
];

export const SETTINGS = [
  '',
  'Urban City (daytime)',
  'Urban City (night)',
  'Dense Forest',
  'Desert',
  'Ocean Surface',
  'Underwater',
  'Space / Cosmic',
  'Interior — Office',
  'Interior — Ancient Temple',
  'Stylized / Abstract World',
  'Post-Apocalyptic',
  'Sci-Fi Station',
];

export const MOODS = [
  '',
  'Epic / Heroic',
  'Dark / Ominous',
  'Whimsical / Playful',
  'Melancholic / Lonely',
  'Tense / Suspenseful',
  'Peaceful / Serene',
  'Mysterious / Ethereal',
  'Energetic / Action',
];

export const ART_STYLES = [
  '',
  '3D Photorealistic',
  'Stylized 3D (Disney/Pixar look)',
  '2.5D Hybrid',
  'Cel-shaded / Anime',
  'Painterly / Concept Art',
  'Matte Painting',
  'Dark Fantasy Realism',
  'Minimalist / Flat',
  'Comic Book / Graphic Novel',
];

export const SHOT_TYPES = [
  '',
  'Extreme Wide',
  'Wide',
  'Medium',
  'Close-up',
  'Extreme Close-up',
  'Over the Shoulder',
  'POV',
  "Bird's Eye",
  "Worm's Eye",
  'Dutch Angle',
];

export const CAMERA_MOVES = [
  '',
  'Static',
  'Pan Left',
  'Pan Right',
  'Tilt Up',
  'Tilt Down',
  'Dolly In',
  'Dolly Out',
  'Orbit',
  'Handheld Shake',
  'Crane Up',
  'Whip Pan',
];

export const LENS_FEELS = [
  '', 'Standard', 'Wide Angle', 'Telephoto', 'Fisheye', 'Macro',
];

export const LIGHTING_OPTIONS = [
  '',
  'Golden Hour',
  'Blue Hour / Dusk',
  'Hard Studio Light',
  'Soft Box / Diffused',
  'Rim / Backlight',
  'Three-Point Studio',
  'Volumetric God Rays',
  'Neon / Cyberpunk',
  'Candlelight / Firelight',
  'Moonlight / Night',
  'Overcast / Flat',
  'HDR Environment',
];

export const COLOR_PALETTES = [
  '',
  'Warm (reds/oranges/yellows)',
  'Cool (blues/greens/purples)',
  'Monochromatic',
  'Complementary Contrast',
  'Muted / Desaturated',
  'Vivid / Hyper-saturated',
  'Earth Tones',
  'Pastel',
  'Neon / High Contrast',
];

export const PIPELINE_CONTEXTS = [
  '',
  'Concept Exploration',
  'Storyboard Reference',
  'Layout / Blocking Pass',
  'Animation Reference',
  'Lighting Mood Test',
  'Compositing / VFX Reference',
  'Final Hero Shot',
  'Marketing / Key Art',
];

export const QUALITY_TAGS = [
  'Ultra-detailed',
  'Cinematic quality',
  '8K resolution',
  'Award-winning composition',
  'Octane render',
  'Unreal Engine 5',
  'Hyper-realistic',
  'Depth of field',
  'Global illumination',
  'Ray tracing',
];

export const NEGATIVE_PRESETS = [
  'blurry',
  'low quality',
  'distorted anatomy',
  'watermark',
  'text overlay',
  'oversaturated',
  'flat lighting',
  'bad composition',
  'extra limbs',
  'duplicate',
];

export function getDefaultFormState() {
  return {
    tool: 'midjourney',
    characterType: '',
    characterState: '',
    subjectFreeText: '',
    setting: '',
    settingFreeText: '',
    mood: '',
    artStyle: '',
    shotType: '',
    cameraMove: '',
    lensFeel: '',
    lighting: '',
    colorPalette: '',
    pipelineContext: '',
    qualityTags: [],
    negativeText: '',
    negativePresets: [],
    aspectRatio: '16:9',
    mjVersion: '6',
    mjStyle: 'raw',
    mjQuality: '1',
  };
}

export const BUILT_IN_TEMPLATES = [
  {
    name: 'Hero Reveal Shot',
    description: 'Epic wide shot, hero character, golden hour, cinematic',
    state: {
      ...getDefaultFormState(),
      characterType: 'Hero',
      characterState: 'Idle',
      subjectFreeText: 'A lone hero standing on a cliff edge, cape flowing in the wind',
      setting: 'Desert',
      mood: 'Epic / Heroic',
      artStyle: '3D Photorealistic',
      shotType: 'Extreme Wide',
      cameraMove: 'Static',
      lensFeel: 'Wide Angle',
      lighting: 'Golden Hour',
      colorPalette: 'Warm (reds/oranges/yellows)',
      pipelineContext: 'Final Hero Shot',
      qualityTags: ['Ultra-detailed', 'Cinematic quality', '8K resolution', 'Depth of field'],
    },
  },
  {
    name: 'Creature Encounter',
    description: 'Dark forest, creature mid-action, volumetric light, tension',
    state: {
      ...getDefaultFormState(),
      characterType: 'Creature',
      characterState: 'Fighting',
      subjectFreeText: 'A towering forest guardian creature with glowing eyes emerging from mist',
      setting: 'Dense Forest',
      mood: 'Tense / Suspenseful',
      artStyle: 'Dark Fantasy Realism',
      shotType: 'Medium',
      cameraMove: 'Dolly In',
      lensFeel: 'Standard',
      lighting: 'Volumetric God Rays',
      colorPalette: 'Muted / Desaturated',
      pipelineContext: 'Concept Exploration',
      qualityTags: ['Ultra-detailed', 'Cinematic quality', 'Global illumination', 'Ray tracing'],
    },
  },
  {
    name: 'Sci-Fi Environment Key Art',
    description: 'Space station interior, cold blue lighting, photorealistic',
    state: {
      ...getDefaultFormState(),
      characterType: 'Environment',
      characterState: '',
      subjectFreeText: 'A vast space station command bridge with holographic displays and stars visible through panoramic windows',
      setting: 'Sci-Fi Station',
      mood: 'Mysterious / Ethereal',
      artStyle: '3D Photorealistic',
      shotType: 'Wide',
      cameraMove: 'Static',
      lensFeel: 'Wide Angle',
      lighting: 'Neon / Cyberpunk',
      colorPalette: 'Cool (blues/greens/purples)',
      pipelineContext: 'Marketing / Key Art',
      qualityTags: ['Ultra-detailed', 'Cinematic quality', '8K resolution', 'Unreal Engine 5', 'Ray tracing'],
    },
  },
  {
    name: 'Storyboard Concept',
    description: 'Simple stylized, mid shot, flat lighting, concept art style',
    state: {
      ...getDefaultFormState(),
      characterType: 'Hero',
      characterState: 'Running',
      subjectFreeText: 'A young adventurer dashing through an alleyway',
      setting: 'Urban City (daytime)',
      mood: 'Energetic / Action',
      artStyle: 'Painterly / Concept Art',
      shotType: 'Medium',
      cameraMove: 'Pan Right',
      lensFeel: 'Standard',
      lighting: 'Overcast / Flat',
      colorPalette: 'Earth Tones',
      pipelineContext: 'Storyboard Reference',
      qualityTags: ['Cinematic quality'],
    },
  },
  {
    name: 'Crowd Scene (Layout Pass)',
    description: 'Urban environment, wide shot, neutral lighting, layout reference',
    state: {
      ...getDefaultFormState(),
      characterType: 'Crowd',
      characterState: 'Idle',
      subjectFreeText: 'A busy marketplace with dozens of NPCs going about their day',
      setting: 'Urban City (daytime)',
      mood: 'Peaceful / Serene',
      artStyle: 'Stylized 3D (Disney/Pixar look)',
      shotType: 'Wide',
      cameraMove: 'Static',
      lensFeel: 'Standard',
      lighting: 'Soft Box / Diffused',
      colorPalette: 'Pastel',
      pipelineContext: 'Layout / Blocking Pass',
      qualityTags: ['Cinematic quality', 'Depth of field'],
    },
  },
];

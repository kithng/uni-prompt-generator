const STORAGE_KEY = 'promptGenerator_library';

export function loadLibrary() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveLibrary(library) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(library));
}

export function addPrompt(prompt) {
  const library = loadLibrary();
  const entry = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    title: prompt.title,
    tool: prompt.tool,
    tags: prompt.tags,
    promptText: prompt.promptText,
    negativePrompt: prompt.negativePrompt || '',
    formState: prompt.formState,
    createdAt: new Date().toISOString(),
  };
  library.unshift(entry);
  saveLibrary(library);
  return entry;
}

export function deletePrompt(id) {
  const library = loadLibrary();
  const updated = library.filter((p) => p.id !== id);
  saveLibrary(updated);
  return updated;
}

export function exportLibrary() {
  const library = loadLibrary();
  const blob = new Blob([JSON.stringify(library, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'prompts.json';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

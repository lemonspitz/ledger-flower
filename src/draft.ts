// What you are typing into a form, kept on this device as you type, so it survives switching to another app.
// Phones may close a backgrounded app to free memory; when it opens again, the form comes back as you left it.
// A draft is dropped when the form is saved or cancelled, and ignored once it is more than 12 hours old.
const KEY = 'll.draft.';
const MAX_AGE = 12 * 3600_000;

export function saveDraft(name: string, value: unknown) {
  try { localStorage.setItem(KEY + name, JSON.stringify({ at: Date.now(), value })); } catch { /* storage full or blocked */ }
}
export function loadDraft<T>(name: string): T | null {
  try {
    const raw = localStorage.getItem(KEY + name);
    if (!raw) return null;
    const { at, value } = JSON.parse(raw) as { at: number; value: T };
    if (Date.now() - at > MAX_AGE) { clearDraft(name); return null; }
    return value;
  } catch { return null; }
}
export function clearDraft(...names: string[]) {
  for (const n of names) try { localStorage.removeItem(KEY + n); } catch { /* ignore */ }
}

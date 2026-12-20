import type { SavedArtwork } from '../engine/types';

const STORAGE_KEY = 'traco_local_gallery_v1';

export function loadGallery(): SavedArtwork[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

export function saveArtworkToGallery(item: SavedArtwork): SavedArtwork[] {
  const current = loadGallery();
  const updated = [item, ...current].slice(0, 30);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // If localStorage quota is reached, keep latest 10 items
    const trimmed = updated.slice(0, 10);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
      return trimmed;
    } catch {
      return current;
    }
  }
  return updated;
}

export function removeArtworkFromGallery(id: string): SavedArtwork[] {
  const current = loadGallery();
  const updated = current.filter((entry) => entry.id !== id);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // ignore storage write failures
  }
  return updated;
}

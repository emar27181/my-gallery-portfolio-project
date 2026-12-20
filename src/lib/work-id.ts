import type { ImageData } from '../data/image';
export function workId(w: ImageData): string {
  return w.id ?? (w.type === 'image' ? 'image:'+w.src : w.type === 'video' ? 'video:'+w.videoId : 'site:'+w.url);
}

import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function extractVideoId(url: string): { platform: string; id: string } | null {
  const patterns = {
    youtube: /(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    tiktok: /tiktok\.com\/@[\w.-]+\/video\/(\d+)/,
    instagram: /instagram\.com\/(?:p|reel)\/([a-zA-Z0-9_-]+)/,
    facebook: /facebook\.com\/.*\/videos\/(\d+)/,
  };

  for (const [platform, pattern] of Object.entries(patterns)) {
    const match = url.match(pattern);
    if (match) {
      return { platform, id: match[1] };
    }
  }
  return null;
}

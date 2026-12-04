const YOUTUBE_VIDEO_ID_REGEX = /^[A-Za-z0-9_-]{11}$/;
const YOUTUBE_PLAYLIST_ID_REGEX = /^[A-Za-z0-9_-]{10,64}$/;

const KNOWN_PLACEHOLDER_IDS = new Set([
  '2WnZ6pJWTBs',
  'Vw6l9vQ9v2U',
  'AkQyEpcjxl8',
  'dQw4w9WgXcQ',
]);

export function isValidYouTubeVideoId(id?: string | null): boolean {
  if (!id || typeof id !== 'string') return false;
  const trimmed = id.trim();
  if (!YOUTUBE_VIDEO_ID_REGEX.test(trimmed)) return false;
  if (KNOWN_PLACEHOLDER_IDS.has(trimmed)) return false;
  return true;
}

export function isValidYouTubePlaylistId(id?: string | null): boolean {
  if (!id || typeof id !== 'string') return false;
  return YOUTUBE_PLAYLIST_ID_REGEX.test(id.trim());
}

export function extractYouTubeVideoId(urlOrId?: string | null): string | null {
  if (!urlOrId || typeof urlOrId !== 'string') return null;
  const trimmed = urlOrId.trim();
  if (!trimmed) return null;

  if (isValidYouTubeVideoId(trimmed)) {
    return trimmed;
  }

  // Reject search URLs or channel URLs explicitly
  if (/\/results\?|search_query=|\/@|\/channel\/|\/user\//i.test(trimmed)) {
    return null;
  }

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.toLowerCase();
    if (
      !host.endsWith('youtube.com') &&
      !host.endsWith('youtube-nocookie.com') &&
      host !== 'youtu.be'
    ) {
      return null;
    }

    if (host === 'youtu.be') {
      const seg = parsed.pathname.replace(/^\/+/, '').split('/')[0];
      return isValidYouTubeVideoId(seg) ? seg : null;
    }

    const vParam = parsed.searchParams.get('v');
    if (vParam && isValidYouTubeVideoId(vParam)) {
      return vParam;
    }

    const pathMatch = parsed.pathname.match(/^\/(?:embed|shorts|live|v)\/([A-Za-z0-9_-]{11})/);
    if (pathMatch?.[1] && isValidYouTubeVideoId(pathMatch[1])) {
      return pathMatch[1];
    }
  } catch {
    const match = trimmed.match(/(?:v=|\/embed\/|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    if (match?.[1] && isValidYouTubeVideoId(match[1])) {
      return match[1];
    }
  }

  return null;
}

export function extractYouTubePlaylistIdFromUrl(urlOrId?: string | null): string | null {
  if (!urlOrId || typeof urlOrId !== 'string') return null;
  const trimmed = urlOrId.trim();
  if (!trimmed) return null;

  if (isValidYouTubePlaylistId(trimmed) && !isValidYouTubeVideoId(trimmed)) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.toLowerCase();
    if (!host.endsWith('youtube.com')) return null;
    const listParam = parsed.searchParams.get('list');
    if (listParam && isValidYouTubePlaylistId(listParam)) {
      return listParam;
    }
  } catch {
    const match = trimmed.match(/[?&]list=([A-Za-z0-9_-]{10,64})/);
    if (match?.[1] && isValidYouTubePlaylistId(match[1])) {
      return match[1];
    }
  }

  return null;
}

export function buildCanonicalYouTubeWatchUrl(videoId: string): string {
  return `https://www.youtube.com/watch?v=${videoId}`;
}

export function buildCanonicalYouTubePlaylistUrl(playlistId: string): string {
  return `https://www.youtube.com/playlist?list=${playlistId}`;
}

export function buildCanonicalYouTubeEmbedUrl(videoId: string): string {
  return `https://www.youtube.com/embed/${videoId}?rel=0`;
}

export function checkTitleAlignment(lessonTitle: string, videoTitle: string): boolean {
  const normalize = (s: string) =>
    s
      .toLowerCase()
      .replace(/^lesson\s*\d+\s*[:\-–—.]\s*/i, '')
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 2);

  const a = normalize(lessonTitle);
  const b = new Set(normalize(videoTitle));
  if (a.length === 0 || b.size === 0) return true;
  const overlap = a.filter((w) => b.has(w)).length;
  return overlap > 0;
}

export interface ValidatedYouTubeResource {
  kind: 'video' | 'playlist' | 'invalid';
  isValid: boolean;
  videoId: string | null;
  playlistId: string | null;
  canonicalUrl: string | null;
  embedUrl: string | null;
  error?: string;
}

export function validateYouTubeResourceLink(
  url?: string | null,
  explicitVideoId?: string | null
): ValidatedYouTubeResource {
  const cleanUrl = (url || '').trim();
  const parsedVideoId =
    (explicitVideoId && isValidYouTubeVideoId(explicitVideoId) ? explicitVideoId.trim() : null) ||
    extractYouTubeVideoId(cleanUrl);

  if (parsedVideoId) {
    return {
      kind: 'video',
      isValid: true,
      videoId: parsedVideoId,
      playlistId: extractYouTubePlaylistIdFromUrl(cleanUrl),
      canonicalUrl: buildCanonicalYouTubeWatchUrl(parsedVideoId),
      embedUrl: buildCanonicalYouTubeEmbedUrl(parsedVideoId),
    };
  }

  const parsedPlaylistId = extractYouTubePlaylistIdFromUrl(cleanUrl);
  if (parsedPlaylistId && !/\/watch\?/i.test(cleanUrl)) {
    return {
      kind: 'playlist',
      isValid: true,
      videoId: null,
      playlistId: parsedPlaylistId,
      canonicalUrl: buildCanonicalYouTubePlaylistUrl(parsedPlaylistId),
      embedUrl: null,
    };
  }

  return {
    kind: 'invalid',
    isValid: false,
    videoId: null,
    playlistId: null,
    canonicalUrl: null,
    embedUrl: null,
    error: !cleanUrl
      ? 'Video link is missing.'
      : /\/results\?|search_query=/i.test(cleanUrl)
      ? 'This lesson does not yet have a verified direct YouTube video ID.'
      : 'Invalid or unavailable YouTube video URL.',
  };
}

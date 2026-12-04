export interface RetrievedYouTubeVideo {
  videoId: string;
  index: number;
  title: string;
  url: string;
  duration: string;
  durationMinutes: number;
  channelName: string;
}

export interface RetrievedYouTubePlaylistResult {
  ok: true;
  source: 'youtube_data_api_v3' | 'youtube_innertube';
  playlistId: string;
  playlistUrl: string;
  playlistTitle: string;
  channelName: string;
  totalVideos: number;
  videos: RetrievedYouTubeVideo[];
  fetchedAt: string;
}

export interface RetrievedYouTubePlaylistError {
  ok: false;
  playlistId: string;
  playlistUrl: string;
  error: string;
  videos: [];
}

export type YouTubePlaylistFetchResponse =
  | RetrievedYouTubePlaylistResult
  | RetrievedYouTubePlaylistError;

const CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours
const playlistCache = new Map<string, { expiresAt: number; data: RetrievedYouTubePlaylistResult }>();

const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

export function extractYouTubePlaylistId(input: string): string | null {
  const trimmed = (input || '').trim();
  if (!trimmed) return null;

  // Direct playlist ID
  if (/^[A-Za-z0-9_-]{10,64}$/.test(trimmed)) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    const listParam = parsed.searchParams.get('list');
    if (listParam && /^[A-Za-z0-9_-]{10,64}$/.test(listParam)) {
      return listParam;
    }
  } catch {
    const match = trimmed.match(/[?&]list=([A-Za-z0-9_-]{10,64})/);
    if (match?.[1]) return match[1];
  }

  return null;
}

export function parseDurationToMinutesAndLabel(rawDuration: string): {
  duration: string;
  durationMinutes: number;
} {
  const cleaned = (rawDuration || '').trim();
  if (!cleaned) {
    return { duration: '', durationMinutes: 15 };
  }

  // ISO-8601 format e.g. PT1H22M19S
  const isoMatch = cleaned.match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/i);
  if (isoMatch) {
    const h = parseInt(isoMatch[1] || '0', 10);
    const m = parseInt(isoMatch[2] || '0', 10);
    const s = parseInt(isoMatch[3] || '0', 10);
    const totalSec = h * 3600 + m * 60 + s;
    const label =
      h > 0
        ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
        : `${m}:${String(s).padStart(2, '0')}`;
    return {
      duration: label,
      durationMinutes: Math.max(1, Math.round(totalSec / 60) || 1),
    };
  }

  // Colon format e.g. "1:22:19" or "18:45"
  const parts = cleaned
    .split(':')
    .map((p) => parseInt(p.replace(/[^\d]/g, ''), 10))
    .filter((n) => !Number.isNaN(n));

  if (parts.length === 3) {
    const totalSec = parts[0] * 3600 + parts[1] * 60 + parts[2];
    return {
      duration: cleaned,
      durationMinutes: Math.max(1, Math.round(totalSec / 60) || 1),
    };
  }
  if (parts.length === 2) {
    const totalSec = parts[0] * 60 + parts[1];
    return {
      duration: cleaned,
      durationMinutes: Math.max(1, Math.round(totalSec / 60) || 1),
    };
  }

  return { duration: cleaned, durationMinutes: 15 };
}

function isUnavailableTitle(title: string): boolean {
  const lower = title.trim().toLowerCase();
  return (
    !lower ||
    lower === '[private video]' ||
    lower === '[deleted video]' ||
    lower === 'private video' ||
    lower === 'deleted video'
  );
}

function extractText(node: any): string {
  if (!node) return '';
  if (typeof node === 'string') return node;
  if (typeof node.simpleText === 'string') return node.simpleText;
  if (typeof node.content === 'string') return node.content;
  if (Array.isArray(node.runs)) {
    return node.runs.map((r: any) => r?.text || '').join('');
  }
  return '';
}

function extractDurationTextFromNode(node: any): string {
  if (!node || typeof node !== 'object') return '';

  // Try common YouTube duration fields
  const direct = extractText(node.lengthText);
  if (/^\d{1,2}:\d{2}(?::\d{2})?$/.test(direct.trim())) return direct.trim();

  // Recursive search limited to duration/time badges
  const queue: any[] = [node];
  let visited = 0;
  while (queue.length > 0 && visited < 200) {
    const curr = queue.shift();
    visited++;
    if (!curr || typeof curr !== 'object') continue;

    if (typeof curr.text === 'string' && /^\d{1,2}:\d{2}(?::\d{2})?$/.test(curr.text.trim())) {
      return curr.text.trim();
    }
    if (
      typeof curr.simpleText === 'string' &&
      /^\d{1,2}:\d{2}(?::\d{2})?$/.test(curr.simpleText.trim())
    ) {
      return curr.simpleText.trim();
    }

    if (Array.isArray(curr)) {
      for (const item of curr) queue.push(item);
    } else {
      for (const key of Object.keys(curr)) {
        if (key === 'navigationEndpoint' || key === 'rendererContext') continue;
        const val = curr[key];
        if (val && typeof val === 'object') queue.push(val);
      }
    }
  }
  return '';
}

function looksLikeViewCountOrTimeAgo(str: string): boolean {
  const trimmed = str.trim();
  if (!trimmed) return true;
  if (/^\d+(\.\d+)?[KMB]?\s*(views?|watching)?$/i.test(trimmed)) return true;
  if (/\bviews?\b/i.test(trimmed)) return true;
  if (/\b(ago|streamed|premiered|hours?|days?|weeks?|months?|years?|minutes?)\b/i.test(trimmed))
    return true;
  if (/^[\s•·|-]+$/.test(trimmed)) return true;
  return false;
}

function extractVideoFromLockupViewModel(
  lvm: any,
  playlistId: string,
  fallbackChannel: string
): Omit<RetrievedYouTubeVideo, 'index'> | null {
  if (!lvm || lvm.contentType !== 'LOCKUP_CONTENT_TYPE_VIDEO') return null;
  const videoId = typeof lvm.contentId === 'string' ? lvm.contentId.trim() : '';
  if (!videoId) return null;

  const meta = lvm.metadata?.lockupMetadataViewModel;
  const title = extractText(meta?.title).trim();
  if (isUnavailableTitle(title)) return null;

  const rawDuration = extractDurationTextFromNode(lvm.contentImage);
  const { duration, durationMinutes } = parseDurationToMinutesAndLabel(rawDuration);

  // Extract channel name carefully (never view counts)
  let channelName = fallbackChannel;
  const rows = meta?.metadata?.contentMetadataViewModel?.metadataRows;
  if (Array.isArray(rows)) {
    for (const row of rows) {
      if (!Array.isArray(row?.metadataParts)) continue;
      for (const part of row.metadataParts) {
        const candidate = extractText(part?.text).trim();
        if (candidate && !looksLikeViewCountOrTimeAgo(candidate)) {
          channelName = candidate;
          break;
        }
      }
      if (channelName !== fallbackChannel || fallbackChannel !== 'YouTube Educator') break;
    }
  }

  return {
    videoId,
    title,
    url: `https://www.youtube.com/watch?v=${videoId}`,
    duration,
    durationMinutes,
    channelName: channelName || 'YouTube Educator',
  };
}

function extractVideoFromPlaylistRenderer(
  pvr: any,
  playlistId: string,
  fallbackChannel: string
): Omit<RetrievedYouTubeVideo, 'index'> | null {
  if (!pvr || typeof pvr.videoId !== 'string') return null;
  const videoId = pvr.videoId.trim();
  if (!videoId) return null;

  const title = extractText(pvr.title).trim();
  if (isUnavailableTitle(title)) return null;

  const rawDuration =
    extractText(pvr.lengthText).trim() || extractDurationTextFromNode(pvr.thumbnailOverlays);
  const { duration, durationMinutes } = parseDurationToMinutesAndLabel(rawDuration);

  const byline = extractText(pvr.shortBylineText).trim() || extractText(pvr.longBylineText).trim();
  const channelName =
    byline && !looksLikeViewCountOrTimeAgo(byline) ? byline : fallbackChannel || 'YouTube Educator';

  return {
    videoId,
    title,
    url: `https://www.youtube.com/watch?v=${videoId}`,
    duration,
    durationMinutes,
    channelName,
  };
}

/**
 * Extracts items AND ONLY playlist-container continuation tokens (never recommended/sidebar continuations).
 */
function collectPlaylistItemsAndContinuation(
  root: any,
  playlistId: string,
  fallbackChannel: string
): {
  videos: Omit<RetrievedYouTubeVideo, 'index'>[];
  continuationToken: string | null;
} {
  const videos: Omit<RetrievedYouTubeVideo, 'index'>[] = [];
  let continuationToken: string | null = null;

  function parseArrayContents(contents: any[]) {
    for (const item of contents) {
      if (!item || typeof item !== 'object') continue;
      if (item.playlistVideoRenderer) {
        const parsed = extractVideoFromPlaylistRenderer(
          item.playlistVideoRenderer,
          playlistId,
          fallbackChannel
        );
        if (parsed) videos.push(parsed);
      } else if (item.lockupViewModel) {
        const parsed = extractVideoFromLockupViewModel(
          item.lockupViewModel,
          playlistId,
          fallbackChannel
        );
        if (parsed) videos.push(parsed);
      } else if (item.continuationItemRenderer) {
        const token =
          item.continuationItemRenderer?.continuationEndpoint?.continuationCommand?.token;
        if (typeof token === 'string' && token) {
          continuationToken = token;
        }
      }
    }
  }

  // Case 1: browse response with onResponseReceivedActions -> appendContinuationItemsAction
  if (Array.isArray(root?.onResponseReceivedActions)) {
    for (const action of root.onResponseReceivedActions) {
      const items =
        action?.appendContinuationItemsAction?.continuationItems ||
        action?.reloadContinuationItemsCommand?.continuationItems;
      if (Array.isArray(items)) {
        parseArrayContents(items);
      }
    }
  }

  // Case 2: Find playlistVideoListRenderer or the itemSectionRenderer/list holding playlist items
  function walkContainers(node: any) {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) {
      for (const el of node) walkContainers(el);
      return;
    }

    if (node.playlistVideoListRenderer && Array.isArray(node.playlistVideoListRenderer.contents)) {
      parseArrayContents(node.playlistVideoListRenderer.contents);
      return;
    }

    // Modern YouTube wraps playlist videos inside itemSectionRenderer.contents or sectionListRenderer
    if (Array.isArray(node.contents)) {
      const hasPlaylistVideos = node.contents.some(
        (c: any) =>
          Boolean(c?.playlistVideoRenderer) ||
          c?.lockupViewModel?.contentType === 'LOCKUP_CONTENT_TYPE_VIDEO'
      );
      if (hasPlaylistVideos) {
        parseArrayContents(node.contents);
        return;
      }
    }

    for (const key of Object.keys(node)) {
      if (key === 'onResponseReceivedActions') continue;
      walkContainers(node[key]);
    }
  }

  walkContainers(root);
  return { videos, continuationToken };
}

function extractPlaylistMetadata(data: any): {
  playlistTitle: string;
  channelName: string;
  alertError: string | null;
} {
  let playlistTitle = '';
  let channelName = '';
  let alertError: string | null = null;

  function walk(node: any) {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) {
      for (const item of node) walk(item);
      return;
    }

    if (node.playlistHeaderRenderer) {
      const h = node.playlistHeaderRenderer;
      playlistTitle = playlistTitle || extractText(h.title).trim();
      channelName = channelName || extractText(h.ownerText).trim();
    }
    if (node.pageHeaderViewModel) {
      const ph = node.pageHeaderViewModel;
      playlistTitle = playlistTitle || extractText(ph.title?.dynamicTextViewModel?.text).trim();
    }
    if (node.alertRenderer?.type === 'ERROR') {
      alertError = alertError || extractText(node.alertRenderer.text).trim();
    }

    for (const key of Object.keys(node)) {
      walk(node[key]);
    }
  }

  walk(data);
  return { playlistTitle, channelName, alertError };
}

async function fetchViaYouTubeDataApiV3(
  playlistId: string,
  apiKey: string
): Promise<RetrievedYouTubePlaylistResult> {
  const playlistUrl = `https://www.youtube.com/playlist?list=${playlistId}`;

  // 1. Fetch playlist title & owner channel
  const plMetaUrl = new URL('https://www.googleapis.com/youtube/v3/playlists');
  plMetaUrl.searchParams.set('part', 'snippet');
  plMetaUrl.searchParams.set('id', playlistId);
  plMetaUrl.searchParams.set('key', apiKey);

  const plMetaResp = await fetch(plMetaUrl.toString());
  if (!plMetaResp.ok) {
    throw new Error(`YouTube Data API playlists request failed (${plMetaResp.status})`);
  }
  const plMetaJson: any = await plMetaResp.json();
  const plSnippet = plMetaJson?.items?.[0]?.snippet;
  if (!plSnippet) {
    throw new Error(`Playlist "${playlistId}" was not found or is private.`);
  }

  const playlistTitle = plSnippet.title || `Playlist ${playlistId}`;
  const playlistChannel = plSnippet.channelTitle || 'YouTube Educator';

  // 2. Paginate through ALL playlistItems using nextPageToken
  const rawItems: Array<{
    videoId: string;
    title: string;
    channelName: string;
  }> = [];

  let nextPageToken: string | undefined = undefined;
  let pageCount = 0;

  do {
    pageCount++;
    const itemsUrl = new URL('https://www.googleapis.com/youtube/v3/playlistItems');
    itemsUrl.searchParams.set('part', 'snippet,contentDetails,status');
    itemsUrl.searchParams.set('playlistId', playlistId);
    itemsUrl.searchParams.set('maxResults', '50');
    itemsUrl.searchParams.set('key', apiKey);
    if (nextPageToken) {
      itemsUrl.searchParams.set('pageToken', nextPageToken);
    }

    const resp = await fetch(itemsUrl.toString());
    if (!resp.ok) {
      throw new Error(`YouTube Data API playlistItems failed (${resp.status})`);
    }
    const json: any = await resp.json();
    const items = Array.isArray(json.items) ? json.items : [];
    for (const item of items) {
      const videoId = item?.contentDetails?.videoId || item?.snippet?.resourceId?.videoId;
      const title = (item?.snippet?.title || '').trim();
      const privacyStatus = item?.status?.privacyStatus;
      if (!videoId || isUnavailableTitle(title) || privacyStatus === 'private') {
        continue;
      }
      rawItems.push({
        videoId,
        title,
        channelName:
          (item?.snippet?.videoOwnerChannelTitle || playlistChannel || 'YouTube Educator').trim(),
      });
    }
    nextPageToken = json.nextPageToken;
  } while (nextPageToken && pageCount < 60);

  if (rawItems.length === 0) {
    throw new Error(`Playlist "${playlistTitle}" contains 0 public playable videos.`);
  }

  // 3. Batch fetch durations via /videos (50 IDs per request)
  const durationMap = new Map<string, { duration: string; durationMinutes: number }>();
  for (let i = 0; i < rawItems.length; i += 50) {
    const batch = rawItems.slice(i, i + 50);
    const videosUrl = new URL('https://www.googleapis.com/youtube/v3/videos');
    videosUrl.searchParams.set('part', 'contentDetails');
    videosUrl.searchParams.set('id', batch.map((b) => b.videoId).join(','));
    videosUrl.searchParams.set('key', apiKey);

    const vResp = await fetch(videosUrl.toString());
    if (vResp.ok) {
      const vJson: any = await vResp.json();
      for (const v of vJson?.items || []) {
        const parsed = parseDurationToMinutesAndLabel(v?.contentDetails?.duration || '');
        durationMap.set(v.id, parsed);
      }
    }
  }

  const seen = new Set<string>();
  const videos: RetrievedYouTubeVideo[] = [];
  for (const item of rawItems) {
    if (seen.has(item.videoId)) continue;
    seen.add(item.videoId);
    const dur = durationMap.get(item.videoId) || { duration: '', durationMinutes: 15 };
    videos.push({
      videoId: item.videoId,
      index: videos.length + 1,
      title: item.title,
      url: `https://www.youtube.com/watch?v=${item.videoId}`,
      duration: dur.duration,
      durationMinutes: dur.durationMinutes,
      channelName: item.channelName,
    });
  }

  return {
    ok: true,
    source: 'youtube_data_api_v3',
    playlistId,
    playlistUrl,
    playlistTitle,
    channelName: playlistChannel,
    totalVideos: videos.length,
    videos,
    fetchedAt: new Date().toISOString(),
  };
}

async function fetchViaYouTubeInnertube(playlistId: string): Promise<RetrievedYouTubePlaylistResult> {
  const playlistUrl = `https://www.youtube.com/playlist?list=${playlistId}`;
  const htmlResp = await fetch(playlistUrl, {
    headers: {
      'User-Agent': USER_AGENT,
      'Accept-Language': 'en-US,en;q=0.9',
    },
  });

  if (!htmlResp.ok) {
    throw new Error(`YouTube playlist page returned HTTP ${htmlResp.status}.`);
  }

  const html = await htmlResp.text();
  const initialDataMatch = html.match(/var ytInitialData\s*=\s*(\{[\s\S]*?\});<\/script>/);
  if (!initialDataMatch?.[1]) {
    throw new Error('Could not parse YouTube playlist data from page response.');
  }

  const initialData = JSON.parse(initialDataMatch[1]);
  const apiKey =
    html.match(/"INNERTUBE_API_KEY":"([^"]+)"/)?.[1] ||
    html.match(/"innertubeApiKey":"([^"]+)"/)?.[1] ||
    '';
  const clientVersion =
    html.match(/"INNERTUBE_CLIENT_VERSION":"([^"]+)"/)?.[1] || '2.20250101.00.00';

  const meta = extractPlaylistMetadata(initialData);
  if (meta.alertError && /not exist|private|unavailable/i.test(meta.alertError)) {
    throw new Error(meta.alertError);
  }

  const collected: Omit<RetrievedYouTubeVideo, 'index'>[] = [];
  const seenIds = new Set<string>();
  const pushUnique = (items: Omit<RetrievedYouTubeVideo, 'index'>[]) => {
    for (const item of items) {
      if (seenIds.has(item.videoId)) continue;
      seenIds.add(item.videoId);
      collected.push(item);
    }
  };

  let { videos: initialVideos, continuationToken } = collectPlaylistItemsAndContinuation(
    initialData,
    playlistId,
    meta.channelName || 'YouTube Educator'
  );
  pushUnique(initialVideos);

  let playlistTitle = meta.playlistTitle || `Playlist ${playlistId}`;
  let channelName = meta.channelName || '';

  // Modern YouTube playlists often load video items dynamically via youtubei/v1/browse
  if (collected.length === 0 && apiKey) {
    const browseResp = await fetch(`https://www.youtube.com/youtubei/v1/browse?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': USER_AGENT,
        'Accept-Language': 'en-US,en;q=0.9',
      },
      body: JSON.stringify({
        context: {
          client: {
            clientName: 'WEB',
            clientVersion,
            hl: 'en',
            gl: 'US',
          },
        },
        browseId: `VL${playlistId}`,
      }),
    });

    if (browseResp.ok) {
      const browseJson: any = await browseResp.json();
      const browseMeta = extractPlaylistMetadata(browseJson);
      if (browseMeta.alertError && /not exist|private|unavailable/i.test(browseMeta.alertError)) {
        throw new Error(browseMeta.alertError);
      }
      if (!meta.playlistTitle && browseMeta.playlistTitle) {
        playlistTitle = browseMeta.playlistTitle;
      }
      if (!channelName && browseMeta.channelName) {
        channelName = browseMeta.channelName;
      }

      const firstBrowse = collectPlaylistItemsAndContinuation(
        browseJson,
        playlistId,
        channelName || 'YouTube Educator'
      );
      pushUnique(firstBrowse.videos);
      continuationToken = firstBrowse.continuationToken;
    }
  }

  // Paginate remaining continuation tokens inside the playlist list
  let pageCount = 0;
  const visitedTokens = new Set<string>();
  while (continuationToken && apiKey && pageCount < 30 && !visitedTokens.has(continuationToken)) {
    visitedTokens.add(continuationToken);
    pageCount++;

    const nextResp = await fetch(`https://www.youtube.com/youtubei/v1/browse?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': USER_AGENT,
        'Accept-Language': 'en-US,en;q=0.9',
      },
      body: JSON.stringify({
        context: {
          client: {
            clientName: 'WEB',
            clientVersion,
            hl: 'en',
            gl: 'US',
          },
        },
        continuation: continuationToken,
      }),
    });

    if (!nextResp.ok) break;
    const nextJson: any = await nextResp.json();
    const nextBatch = collectPlaylistItemsAndContinuation(
      nextJson,
      playlistId,
      channelName || 'YouTube Educator'
    );
    pushUnique(nextBatch.videos);
    continuationToken = nextBatch.continuationToken;
  }

  if (collected.length === 0) {
    throw new Error(
      `No public playable videos were found in YouTube playlist "${playlistId}". It may be private, empty, or unavailable.`
    );
  }

  const resolvedChannel =
    channelName ||
    collected.find((v) => v.channelName && v.channelName !== 'YouTube Educator')?.channelName ||
    'YouTube Educator';

  const videos: RetrievedYouTubeVideo[] = collected.map((v, i) => ({
    ...v,
    index: i + 1,
    channelName:
      v.channelName && v.channelName !== 'YouTube Educator' ? v.channelName : resolvedChannel,
  }));

  return {
    ok: true,
    source: 'youtube_innertube',
    playlistId,
    playlistUrl,
    playlistTitle,
    channelName: resolvedChannel,
    totalVideos: videos.length,
    videos,
    fetchedAt: new Date().toISOString(),
  };
}

export async function fetchYouTubePlaylistVideos(
  playlistIdOrUrl: string,
  options?: { forceRefresh?: boolean }
): Promise<YouTubePlaylistFetchResponse> {
  const playlistId = extractYouTubePlaylistId(playlistIdOrUrl);
  if (!playlistId) {
    return {
      ok: false,
      playlistId: playlistIdOrUrl || '',
      playlistUrl: '',
      error: 'Invalid YouTube playlist ID or URL.',
      videos: [],
    };
  }

  const playlistUrl = `https://www.youtube.com/playlist?list=${playlistId}`;

  if (!options?.forceRefresh) {
    const cached = playlistCache.get(playlistId);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.data;
    }
  }

  const ytApiKey = (process.env.YOUTUBE_API_KEY || '').trim();

  try {
    let result: RetrievedYouTubePlaylistResult;
    if (ytApiKey) {
      try {
        result = await fetchViaYouTubeDataApiV3(playlistId, ytApiKey);
      } catch (apiErr) {
        // Only fall back to Innertube if Data API v3 call fails transiently
        console.warn('YouTube Data API v3 fallback to Innertube:', (apiErr as Error)?.message);
        result = await fetchViaYouTubeInnertube(playlistId);
      }
    } else {
      result = await fetchViaYouTubeInnertube(playlistId);
    }

    playlistCache.set(playlistId, {
      expiresAt: Date.now() + CACHE_TTL_MS,
      data: result,
    });
    return result;
  } catch (err: any) {
    return {
      ok: false,
      playlistId,
      playlistUrl,
      error: err?.message || 'Unable to retrieve YouTube playlist videos right now.',
      videos: [],
    };
  }
}

export interface VerifiedYouTubeVideoCheckResult {
  ok: boolean;
  videoId: string;
  exists: boolean;
  embeddable: boolean;
  title: string;
  channelName: string;
  watchUrl: string;
  embedUrl: string | null;
  titleMatches: boolean;
  error?: string;
}

const videoVerifyCache = new Map<
  string,
  { expiresAt: number; data: Omit<VerifiedYouTubeVideoCheckResult, 'titleMatches'> }
>();

function titlesLikelyMatch(expectedTitle: string, actualTitle: string): boolean {
  const cleanTokens = (text: string) =>
    text
      .toLowerCase()
      .replace(/^lesson\s*\d+\s*[:\-–—.]\s*/i, '')
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 2);

  const exp = cleanTokens(expectedTitle);
  const act = new Set(cleanTokens(actualTitle));
  if (exp.length === 0 || act.size === 0) return true;
  return exp.some((tok) => act.has(tok));
}

export async function verifyYouTubeVideoById(
  videoIdInput: string,
  expectedTitle?: string
): Promise<VerifiedYouTubeVideoCheckResult> {
  const raw = (videoIdInput || '').trim();
  const idMatch = raw.match(/^[A-Za-z0-9_-]{11}$/)
    ? raw
    : raw.match(/(?:v=|\/embed\/|youtu\.be\/)([A-Za-z0-9_-]{11})/)?.[1] || '';

  if (!idMatch) {
    return {
      ok: false,
      videoId: raw,
      exists: false,
      embeddable: false,
      title: '',
      channelName: '',
      watchUrl: '',
      embedUrl: null,
      titleMatches: false,
      error: 'Invalid YouTube video ID.',
    };
  }

  const watchUrl = `https://www.youtube.com/watch?v=${idMatch}`;
  const embedUrl = `https://www.youtube.com/embed/${idMatch}?rel=0`;

  const cached = videoVerifyCache.get(idMatch);
  if (cached && cached.expiresAt > Date.now()) {
    const base = cached.data;
    return {
      ...base,
      titleMatches: expectedTitle ? titlesLikelyMatch(expectedTitle, base.title) : true,
    };
  }

  try {
    const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(watchUrl)}&format=json`;
    const oembedResp = await fetch(oembedUrl, {
      headers: { 'User-Agent': USER_AGENT },
    });

    if (oembedResp.ok) {
      const oJson: any = await oembedResp.json();
      const title = typeof oJson?.title === 'string' ? oJson.title.trim() : '';
      const channelName = typeof oJson?.author_name === 'string' ? oJson.author_name.trim() : '';
      const base: Omit<VerifiedYouTubeVideoCheckResult, 'titleMatches'> = {
        ok: true,
        videoId: idMatch,
        exists: true,
        embeddable: true,
        title,
        channelName,
        watchUrl,
        embedUrl,
      };
      videoVerifyCache.set(idMatch, { expiresAt: Date.now() + CACHE_TTL_MS, data: base });
      return {
        ...base,
        titleMatches: expectedTitle ? titlesLikelyMatch(expectedTitle, title) : true,
      };
    }

    // oEmbed 401/403 usually means video exists but embedding is disabled by uploader.
    // Check watch page playabilityStatus to distinguish embed-disabled vs deleted/unavailable.
    const watchResp = await fetch(watchUrl, {
      headers: { 'User-Agent': USER_AGENT, 'Accept-Language': 'en-US,en;q=0.9' },
    });
    const html = watchResp.ok ? await watchResp.text() : '';
    const statusMatch = html.match(/"playabilityStatus":\{"status":"([^"]+)"/);
    const playStatus = statusMatch?.[1] || '';
    const titleMatch = html.match(/"videoDetails":\{[\s\S]*?"title":"([^"]+)"/);
    const authorMatch = html.match(/"videoDetails":\{[\s\S]*?"author":"([^"]+)"/);

    const exists = playStatus === 'OK' || Boolean(titleMatch?.[1] && playStatus !== 'ERROR');
    const resolvedTitle = titleMatch?.[1]?.replace(/\\u0026/g, '&') || expectedTitle || '';
    const resolvedAuthor = authorMatch?.[1]?.replace(/\\u0026/g, '&') || '';

    const base: Omit<VerifiedYouTubeVideoCheckResult, 'titleMatches'> = {
      ok: exists,
      videoId: idMatch,
      exists,
      embeddable: false,
      title: resolvedTitle,
      channelName: resolvedAuthor,
      watchUrl,
      embedUrl: null,
      error: exists
        ? 'YouTube embedding is disabled by the creator for this video. Use Watch on YouTube to open it directly.'
        : 'This YouTube video is unavailable or has been deleted.',
    };
    videoVerifyCache.set(idMatch, { expiresAt: Date.now() + CACHE_TTL_MS, data: base });
    return {
      ...base,
      titleMatches: expectedTitle && resolvedTitle ? titlesLikelyMatch(expectedTitle, resolvedTitle) : exists,
    };
  } catch (err: any) {
    return {
      ok: false,
      videoId: idMatch,
      exists: false,
      embeddable: false,
      title: expectedTitle || '',
      channelName: '',
      watchUrl,
      embedUrl: null,
      titleMatches: false,
      error: err?.message || 'Unable to verify this YouTube video right now.',
    };
  }
}


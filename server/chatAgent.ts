import crypto from 'crypto';
import zlib from 'zlib';
import type { Request, Response } from 'express';
import {
  FunctionCallingConfigMode,
  FunctionDeclaration,
  GoogleGenAI,
  ThinkingLevel,
  Type,
} from '@google/genai';

export interface CachedDocumentEntry {
  fileHash: string;
  fileName: string;
  mimeType: string;
  kind: 'pdf' | 'docx' | 'image' | 'text';
  extractedText: string;
  cachedSummary: string;
  inlineBase64?: string;
  byteSize: number;
  createdAt: number;
  lastAccessedAt: number;
}

export interface AgentStepInfo {
  id: string;
  label: string;
  detail?: string;
  status: 'running' | 'done' | 'skipped';
}

export interface VerifiedSourceLink {
  title: string;
  url: string;
}

export interface StudyPlanArtifact {
  title: string;
  durationLabel: string;
  dailyHours?: string;
  days: Array<{
    day: string;
    focus: string;
    tasks: string[];
    outcome?: string;
  }>;
}

export interface ComparisonArtifact {
  title: string;
  criteria: string[];
  options: Array<{
    name: string;
    summary: string;
    keySkills: string[];
    difficulty?: string;
    bestFor?: string;
    highlights: Record<string, string>;
  }>;
}

export interface AgentResultPayload {
  reply: string;
  sources: VerifiedSourceLink[];
  agentSteps: AgentStepInfo[];
  studyPlan?: StudyPlanArtifact;
  comparison?: ComparisonArtifact;
  cachedFileMeta?: {
    fileHash: string;
    fileName: string;
    kind: string;
    summary: string;
  };
  usedWebSearch: boolean;
  intent: AgentIntent;
  agentMode?: AgentMode;
}

export type AgentMode = 'student_mentor' | 'news_research';

export type AgentIntent =
  | 'greeting'
  | 'simple_concept'
  | 'web_search'
  | 'document_analysis'
  | 'agent_task';

// Bounded in-memory LRU cache for uploaded documents (never written to disk)
const MAX_CACHED_DOCS = 40;
const MAX_TOTAL_CACHE_BYTES = 35 * 1024 * 1024; // 35MB cap across all cached docs
const documentCache = new Map<string, CachedDocumentEntry>();

function getTotalCacheBytes(): number {
  let total = 0;
  for (const entry of documentCache.values()) {
    total += entry.byteSize;
  }
  return total;
}

function setCachedDocument(entry: CachedDocumentEntry): void {
  if (documentCache.has(entry.fileHash)) {
    documentCache.delete(entry.fileHash);
  }
  documentCache.set(entry.fileHash, entry);

  // Evict LRU entries if over count or memory budget
  while (
    documentCache.size > MAX_CACHED_DOCS ||
    (documentCache.size > 1 && getTotalCacheBytes() > MAX_TOTAL_CACHE_BYTES)
  ) {
    const oldestKey = documentCache.keys().next().value;
    if (!oldestKey) break;
    documentCache.delete(oldestKey);
  }
}

function getCachedDocument(fileHash: string): CachedDocumentEntry | undefined {
  const existing = documentCache.get(fileHash);
  if (!existing) return undefined;
  existing.lastAccessedAt = Date.now();
  // Refresh LRU position
  documentCache.delete(fileHash);
  documentCache.set(fileHash, existing);
  return existing;
}

export function extractTextFromDocxBufferSafe(buf: Buffer): string {
  let eocdOffset = -1;
  const minOffset = Math.max(0, buf.length - 65557);
  for (let i = buf.length - 22; i >= minOffset; i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }
  if (eocdOffset === -1) {
    throw new Error('Uploaded .docx file is not a valid Word document archive.');
  }

  const totalEntries = buf.readUInt16LE(eocdOffset + 10);
  const cdOffset = buf.readUInt32LE(eocdOffset + 16);
  let pos = cdOffset;
  const xmlParts: string[] = [];

  for (let entry = 0; entry < totalEntries && pos + 46 <= buf.length; entry++) {
    if (buf.readUInt32LE(pos) !== 0x02014b50) break;

    const compressionMethod = buf.readUInt16LE(pos + 10);
    const compressedSize = buf.readUInt32LE(pos + 20);
    const fileNameLen = buf.readUInt16LE(pos + 28);
    const extraLen = buf.readUInt16LE(pos + 30);
    const commentLen = buf.readUInt16LE(pos + 32);
    const localHeaderOffset = buf.readUInt32LE(pos + 42);
    const fileName = buf.toString('utf8', pos + 46, pos + 46 + fileNameLen);
    pos += 46 + fileNameLen + extraLen + commentLen;

    if (
      fileName === 'word/document.xml' ||
      fileName.startsWith('word/header') ||
      fileName.startsWith('word/footer')
    ) {
      if (localHeaderOffset + 30 > buf.length || buf.readUInt32LE(localHeaderOffset) !== 0x04034b50) {
        continue;
      }
      const lNameLen = buf.readUInt16LE(localHeaderOffset + 26);
      const lExtraLen = buf.readUInt16LE(localHeaderOffset + 28);
      const dataStart = localHeaderOffset + 30 + lNameLen + lExtraLen;
      const compressedSlice = buf.subarray(dataStart, Math.min(buf.length, dataStart + compressedSize));

      let rawXml = '';
      if (compressionMethod === 0) {
        rawXml = compressedSlice.toString('utf8');
      } else if (compressionMethod === 8) {
        rawXml = zlib.inflateRawSync(compressedSlice).toString('utf8');
      }

      if (rawXml) {
        const plain = rawXml
          .replace(/<\/w:p>/g, '\n')
          .replace(/<w:tab[^>]*\/>/g, ' ')
          .replace(/<w:br[^>]*\/>/g, '\n')
          .replace(/<[^>]+>/g, ' ')
          .replace(/&amp;/g, '&')
          .replace(/&lt;/g, '<')
          .replace(/&gt;/g, '>')
          .replace(/&quot;/g, '"')
          .replace(/&apos;/g, "'")
          .replace(/[ \t]+/g, ' ')
          .replace(/\n{3,}/g, '\n\n')
          .trim();
        if (plain) xmlParts.push(plain);
      }
    }
  }

  return xmlParts.join('\n').trim();
}

function redactPiiText(raw: string): string {
  return raw
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[redacted-email]')
    .replace(/(\+?\d[\d\s\-()]{7,}\d)/g, '[redacted-number]');
}

function sanitizeSafeHttpUrl(rawUrl: unknown): string | null {
  if (typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

function extractVerifiedSourcesFromCandidate(candidate: any, existing: VerifiedSourceLink[]): VerifiedSourceLink[] {
  const chunks = candidate?.groundingMetadata?.groundingChunks;
  if (!Array.isArray(chunks)) return existing;

  const seenUrls = new Set(existing.map((s) => s.url));
  const merged = [...existing];

  for (const chunk of chunks) {
    const uri = sanitizeSafeHttpUrl(chunk?.web?.uri);
    if (!uri || seenUrls.has(uri)) continue;

    let title = typeof chunk?.web?.title === 'string' ? chunk.web.title.trim() : '';
    if (!title) {
      try {
        title = new URL(uri).hostname.replace(/^www\./, '');
      } catch {
        title = 'Web Source';
      }
    }
    seenUrls.add(uri);
    merged.push({ title: title.slice(0, 120), url: uri });
    if (merged.length >= 10) break;
  }

  return merged;
}

function cleanSnippetText(text: string, max = 350): string {
  return text.replace(/\s+/g, ' ').trim().slice(0, max);
}

function sanitizePromptField(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  const cleaned = value.replace(/[\r\n\t\0]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (!cleaned) return '';
  return redactPiiText(cleaned).slice(0, maxLen);
}

export interface SafeServerStudentContext {
  name?: string;
  educationLevel?: string;
  classOrDegree?: string;
  streamOrGroup?: string;
  specialization?: string;
  yearOfStudy?: string;
  boardOrUniversity?: string;
  careerGoals?: string;
  interests?: string[];
  assessmentSummary?: string;
  isMinor?: boolean;
}

export function sanitizeStudentContext(raw: unknown): SafeServerStudentContext | undefined {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return undefined;
  const src = raw as Record<string, unknown>;
  const numericAge = typeof src.age === 'number' && Number.isFinite(src.age) ? src.age : undefined;
  const isMinor =
    Boolean(src.isMinor) ||
    Boolean(src.isMinorProtected) ||
    (numericAge !== undefined && numericAge < 18);

  const safeName = isMinor ? '' : sanitizePromptField(src.name, 60);
  const educationLevel = sanitizePromptField(src.educationLevel, 80);
  const classOrDegree = sanitizePromptField(src.classOrDegree, 100);
  const streamOrGroup = sanitizePromptField(src.streamOrGroup, 100);
  const specialization = sanitizePromptField(src.specialization, 100);
  const yearOfStudy = sanitizePromptField(src.yearOfStudy, 40);
  const boardOrUniversity = sanitizePromptField(src.boardOrUniversity, 120);
  const careerGoals = sanitizePromptField(src.careerGoals, 240);
  const assessmentSummary = sanitizePromptField(src.assessmentSummary, 300);
  const interests = Array.isArray(src.interests)
    ? src.interests
        .filter((item): item is string => typeof item === 'string')
        .map((item) => sanitizePromptField(item, 50))
        .filter(Boolean)
        .slice(0, 8)
    : undefined;

  const out: SafeServerStudentContext = {};
  if (safeName) out.name = safeName;
  if (educationLevel) out.educationLevel = educationLevel;
  if (classOrDegree) out.classOrDegree = classOrDegree;
  if (streamOrGroup) out.streamOrGroup = streamOrGroup;
  if (specialization) out.specialization = specialization;
  if (yearOfStudy) out.yearOfStudy = yearOfStudy;
  if (boardOrUniversity) out.boardOrUniversity = boardOrUniversity;
  if (careerGoals) out.careerGoals = careerGoals;
  if (interests && interests.length > 0) out.interests = interests;
  if (assessmentSummary) out.assessmentSummary = assessmentSummary;
  if (isMinor) out.isMinor = true;

  return Object.keys(out).length > 0 ? out : undefined;
}

interface NormalizedAttachmentResult {
  fileHash: string;
  fileName: string;
  mimeType: string;
  kind: 'pdf' | 'docx' | 'image' | 'text';
  textContent?: string;
  inlineBase64?: string;
  fromCache: boolean;
}

function processAttachmentIntoCache(attachment: any): NormalizedAttachmentResult | null {
  if (!attachment || typeof attachment !== 'object') return null;

  const fileName =
    typeof attachment.fileName === 'string' && attachment.fileName.trim()
      ? attachment.fileName.trim().slice(0, 140)
      : 'document';
  const rawMime = typeof attachment.mimeType === 'string' ? attachment.mimeType.trim().toLowerCase() : '';
  const lowerName = fileName.toLowerCase();

  // Check if client passed an existing cache key (avoids redundant re-upload / re-processing)
  if (typeof attachment.fileHash === 'string' && attachment.fileHash.trim()) {
    const cached = getCachedDocument(attachment.fileHash.trim());
    if (cached) {
      return {
        fileHash: cached.fileHash,
        fileName: cached.fileName,
        mimeType: cached.mimeType,
        kind: cached.kind,
        textContent: cached.extractedText || undefined,
        inlineBase64: cached.inlineBase64,
        fromCache: true,
      };
    }
  }

  // Plain text / Markdown / CSV / JSON
  if (typeof attachment.textContent === 'string' && attachment.textContent.trim()) {
    const cleanText = redactPiiText(attachment.textContent.trim().slice(0, 24000));
    const fileHash = crypto.createHash('sha256').update(`${fileName}:${cleanText}`).digest('hex').slice(0, 24);
    const existing = getCachedDocument(fileHash);
    if (existing) {
      return {
        fileHash: existing.fileHash,
        fileName: existing.fileName,
        mimeType: existing.mimeType,
        kind: existing.kind,
        textContent: existing.extractedText,
        fromCache: true,
      };
    }
    setCachedDocument({
      fileHash,
      fileName,
      mimeType: rawMime || 'text/plain',
      kind: 'text',
      extractedText: cleanText,
      cachedSummary: cleanSnippetText(cleanText, 600),
      byteSize: Buffer.byteLength(cleanText, 'utf8'),
      createdAt: Date.now(),
      lastAccessedAt: Date.now(),
    });
    return {
      fileHash,
      fileName,
      mimeType: rawMime || 'text/plain',
      kind: 'text',
      textContent: cleanText,
      fromCache: false,
    };
  }

  // Binary payload (DOCX, PDF, Image)
  if (typeof attachment.data === 'string' && attachment.data.trim()) {
    const cleanBase64 = attachment.data.includes(';base64,')
      ? attachment.data.split(';base64,')[1]
      : attachment.data;
    if (!cleanBase64 || cleanBase64.length > 12 * 1024 * 1024) {
      return null;
    }

    const fileHash = crypto.createHash('sha256').update(cleanBase64).digest('hex').slice(0, 24);
    const existing = getCachedDocument(fileHash);
    if (existing) {
      return {
        fileHash: existing.fileHash,
        fileName: existing.fileName,
        mimeType: existing.mimeType,
        kind: existing.kind,
        textContent: existing.extractedText || undefined,
        inlineBase64: existing.inlineBase64,
        fromCache: true,
      };
    }

    const isDocx =
      rawMime === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
      lowerName.endsWith('.docx');

    if (isDocx) {
      try {
        const buf = Buffer.from(cleanBase64, 'base64');
        const extracted = redactPiiText(extractTextFromDocxBufferSafe(buf).slice(0, 24000));
        setCachedDocument({
          fileHash,
          fileName,
          mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          kind: 'docx',
          extractedText: extracted || '[Empty DOCX document]',
          cachedSummary: cleanSnippetText(extracted, 600),
          byteSize: Buffer.byteLength(extracted, 'utf8'),
          createdAt: Date.now(),
          lastAccessedAt: Date.now(),
        });
        return {
          fileHash,
          fileName,
          mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          kind: 'docx',
          textContent: extracted,
          fromCache: false,
        };
      } catch (err: any) {
        const fallbackMsg = `Could not parse DOCX archive cleanly (${err?.message || 'unknown error'}).`;
        return {
          fileHash,
          fileName,
          mimeType: rawMime || 'application/octet-stream',
          kind: 'docx',
          textContent: fallbackMsg,
          fromCache: false,
        };
      }
    }

    const isPdf = rawMime === 'application/pdf' || lowerName.endsWith('.pdf');
    const isImage = rawMime.startsWith('image/') || /\.(png|jpe?g|webp|gif)$/i.test(lowerName);
    if (isPdf || isImage) {
      const resolvedMime = isPdf ? 'application/pdf' : rawMime || 'image/png';
      const kind: 'pdf' | 'image' = isPdf ? 'pdf' : 'image';
      const approxBytes = Math.floor((cleanBase64.length * 3) / 4);
      setCachedDocument({
        fileHash,
        fileName,
        mimeType: resolvedMime,
        kind,
        extractedText: '',
        cachedSummary: '',
        inlineBase64: approxBytes <= 8 * 1024 * 1024 ? cleanBase64 : undefined,
        byteSize: approxBytes,
        createdAt: Date.now(),
        lastAccessedAt: Date.now(),
      });
      return {
        fileHash,
        fileName,
        mimeType: resolvedMime,
        kind,
        inlineBase64: cleanBase64,
        fromCache: false,
      };
    }
  }

  return null;
}

interface ClassificationResult {
  intent: AgentIntent;
  agentSubType?: 'study_plan' | 'comparison' | 'external_action' | 'general_agent';
  needsWebSearch: boolean;
  shouldReferenceLatestDoc: boolean;
  isExternalUnsupportedRequest: boolean;
}

function decodeXmlEntities(str: string): string {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

async function performLiveWebSearch(query: string): Promise<{
  contextText: string;
  sources: VerifiedSourceLink[];
}> {
  const cleanQ = query
    .replace(/[^\p{L}\p{N}\s\-.,?&/]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 140);
  const sources: VerifiedSourceLink[] = [];
  const seenUrls = new Set<string>();
  const snippets: string[] = [];

  const isBroadCurrentAffairs =
    /\b(current\s+affairs|top\s+news|news\s+today|happening\s+(in\s+)?(the\s+)?world\s+today|happening\s+in\s+current\s+affairs)\b/i.test(
      cleanQ
    );

  // 1. Live Google News RSS (headlines, dates, publishers, and clickable URLs)
  try {
    const rssUrl = isBroadCurrentAffairs
      ? 'https://news.google.com/rss?hl=en-IN&gl=IN&ceid=IN:en'
      : `https://news.google.com/rss/search?q=${encodeURIComponent(cleanQ)}&hl=en-IN&gl=IN&ceid=IN:en`;

    const rssRes = await fetch(rssUrl, {
      signal: AbortSignal.timeout(5000),
      headers: { 'User-Agent': 'Mozilla/5.0 PathFinderAgent/1.0' },
    });

    if (rssRes.ok) {
      const xml = await rssRes.text();
      const itemRegex = /<item>([\s\S]*?)<\/item>/g;
      let match: RegExpExecArray | null;
      let count = 0;

      while ((match = itemRegex.exec(xml)) !== null && count < 7) {
        const block = match[1];
        const titleMatch = /<title>([\s\S]*?)<\/title>/i.exec(block);
        const linkMatch = /<link>([\s\S]*?)<\/link>/i.exec(block);
        const dateMatch = /<pubDate>([\s\S]*?)<\/pubDate>/i.exec(block);
        const sourceMatch = /<source[^>]*>([\s\S]*?)<\/source>/i.exec(block);

        const title = titleMatch ? decodeXmlEntities(titleMatch[1]) : '';
        const rawLink = linkMatch ? linkMatch[1].trim() : '';
        const safeLink = sanitizeSafeHttpUrl(rawLink);
        const pubDate = dateMatch ? decodeXmlEntities(dateMatch[1]) : '';
        const publisher = sourceMatch ? decodeXmlEntities(sourceMatch[1]) : 'Google News';

        if (title && safeLink && !seenUrls.has(safeLink)) {
          seenUrls.add(safeLink);
          sources.push({
            title: `${publisher}: ${title}`.slice(0, 120),
            url: safeLink,
          });
          snippets.push(
            `- [${publisher}${pubDate ? ` | ${pubDate}` : ''}] ${title} (Source URL: ${safeLink})`
          );
          count++;
        }
      }
    }
  } catch (err: any) {
    console.warn('Live news RSS search error:', err?.message || err);
  }

  // 2. Wikipedia Live Search API for career/tech/science/general background context
  try {
    const wikiUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(
      cleanQ
    )}&srlimit=3&utf8=&format=json`;
    const wikiRes = await fetch(wikiUrl, {
      signal: AbortSignal.timeout(4000),
      headers: { 'User-Agent': 'PathFinderStudentAgent/1.0 (educational)' },
    });
    if (wikiRes.ok) {
      const wikiJson: any = await wikiRes.json();
      const hits = wikiJson?.query?.search;
      if (Array.isArray(hits)) {
        for (const hit of hits.slice(0, 3)) {
          const title = typeof hit?.title === 'string' ? hit.title.trim() : '';
          const snippet = typeof hit?.snippet === 'string' ? decodeXmlEntities(hit.snippet) : '';
          if (title) {
            const pageUrl = sanitizeSafeHttpUrl(
              `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/\s+/g, '_'))}`
            );
            if (pageUrl && !seenUrls.has(pageUrl)) {
              seenUrls.add(pageUrl);
              sources.push({ title: `Wikipedia: ${title}`.slice(0, 120), url: pageUrl });
              snippets.push(`- [Wikipedia: ${title}] ${snippet} (Source URL: ${pageUrl})`);
            }
          }
        }
      }
    }
  } catch (err: any) {
    console.warn('Wikipedia live search error:', err?.message || err);
  }

  const contextText =
    snippets.length > 0
      ? `VERIFIED LIVE WEB SEARCH RESULTS (fetched right now on ${new Date().toISOString().slice(0, 10)}):\n${snippets.join(
          '\n'
        )}\n\nINSTRUCTIONS FOR USING LIVE RESULTS:\n- Summarize the verified findings clearly in simple English.\n- Only state facts, headlines, and dates that appear in these verified results or established knowledge — NEVER invent news or URLs.\n- Reference sources naturally (clickable source cards will also be displayed below your message).`
      : `[LIVE SEARCH NOTICE: Web search for "${cleanQ}" on ${new Date().toISOString().slice(0, 10)} returned no external articles from live search.\n- Explicitly state to the user in your opening sentence that live search returned no recent articles for this query.\n- Answer based only on established fundamentals, and DO NOT fabricate current headlines, dates, quotes, or pretend to cite real-time news.]`;

  return { contextText, sources };
}

function classifyUserPrompt(
  latestUserText: string,
  hasCurrentAttachment: boolean,
  hasSessionDocuments: boolean,
  agentMode: AgentMode = 'student_mentor'
): ClassificationResult {
  const lower = latestUserText.toLowerCase().trim();
  const wordCount = lower ? lower.split(/\s+/).length : 0;

  // 1. Trivial Greeting / Social Check (Skip heavy planning/search)
  const greetingRegex =
    /^(hi+|hello+|hey+|hii+|namaste|good\s+(morning|afternoon|evening)|thanks?|thank\s+you|ok|okay|bye|goodbye|how\s+are\s+you|who\s+are\s+you)[\s!.,?]*$/i;
  if (!hasCurrentAttachment && wordCount <= 6 && greetingRegex.test(lower)) {
    return {
      intent: 'greeting',
      needsWebSearch: false,
      shouldReferenceLatestDoc: false,
      isExternalUnsupportedRequest: false,
    };
  }

  // 2. Explicitly Unrelated to Uploaded Files
  const explicitlyUnrelated =
    /\b(unrelated\s+to\s+(my\s+)?(uploaded\s+)?(files?|pdfs?|documents?|cv|resume)|ignore\s+(the\s+)?(uploaded\s+)?(file|pdf)|not\s+about\s+(my\s+)?(file|pdf)|separate\s+question|new\s+topic)\b/i.test(
      lower
    );

  // 3. Explicit reference to uploaded file / CV / PDF / image
  const referencesDocument =
    hasCurrentAttachment ||
    (!explicitlyUnrelated &&
      hasSessionDocuments &&
      /\b(uploaded|attached|my\s+pdf|the\s+pdf|this\s+pdf|my\s+file|this\s+file|the\s+file|this\s+document|my\s+document|the\s+document|my\s+cv|my\s+resume|the\s+resume|this\s+image|this\s+photo|above\s+document|in\s+the\s+doc|summarize\s+it|analyse\s+it|analyze\s+it|page\s+\d)\b/i.test(
        lower
      ));

  // If in News & Research Agent mode, any query not already a greeting is treated as research / live web search!
  if (agentMode === 'news_research') {
    if (referencesDocument) {
      return {
        intent: 'document_analysis',
        needsWebSearch: true,
        shouldReferenceLatestDoc: true,
        isExternalUnsupportedRequest: false,
      };
    }
    return {
      intent: 'web_search',
      needsWebSearch: true,
      shouldReferenceLatestDoc: false,
      isExternalUnsupportedRequest: false,
    };
  }

  // 4. Web search triggers (Current affairs, news, live updates, exam dates, career market research)
  const webSearchRegex =
    /\b(today|latest|current\s+affairs|news|recent|happening|right\s+now|this\s+(week|month|year)|202[5-9]|updates?|trending|notification|exam\s+date|admit\s+card|result\s+date|cutoff|cut-off|budget|rbi|repo\s+rate|policy\s+change|who\s+is\s+(the\s+)?(current|present|new)|price\s+of|stock\s+market|salary\s+trends?|job\s+market|hiring\s+trends?|ai\s+news|tech\s+news|technology\s+updates?|new\s+features?|research\s+.*\bcareer|real-?time)\b/i;
  const needsWebSearch = webSearchRegex.test(lower);

  // 5. External unsupported action detection (sending emails, modifying external Google Calendar/Drive, booking, payments)
  const isExternalUnsupportedRequest =
    /\b(send\s+(an?\s+)?email|email\s+this\s+to|post\s+(this\s+)?on\s+(linkedin|twitter|instagram|whatsapp)|add\s+this\s+to\s+my\s+google\s+calendar|create\s+a\s+google\s+doc|book\s+(a\s+)?ticket|delete\s+my\s+account)\b/i.test(
      lower
    );

  // 6. Agent multi-step workflow triggers (Study plans, roadmaps, career/option comparisons)
  const isStudyPlanTask =
    /\b(\d+[-\s]?(day|week|month)\s+(study|revision|learning|prep|preparation)?\s*plan|study\s+plan|revision\s+plan|timetable|schedule|roadmap|weekly\s+plan|checklist)\b/i.test(
      lower
    );
  const isComparisonTask =
    /\b(compare|comparison|vs\.?|versus|difference\s+between|which\s+(is|one\s+is)\s+better|pros\s+and\s+cons|research\s+.*\s+(career|skills?))\b/i.test(
      lower
    );

  if (isExternalUnsupportedRequest) {
    return {
      intent: 'agent_task',
      agentSubType: 'external_action',
      needsWebSearch: false,
      shouldReferenceLatestDoc: referencesDocument,
      isExternalUnsupportedRequest: true,
    };
  }

  if (isComparisonTask) {
    return {
      intent: 'agent_task',
      agentSubType: 'comparison',
      needsWebSearch: needsWebSearch || /\b(research|career|job\s+market|salary)\b/i.test(lower),
      shouldReferenceLatestDoc: referencesDocument,
      isExternalUnsupportedRequest: false,
    };
  }

  if (isStudyPlanTask) {
    return {
      intent: 'agent_task',
      agentSubType: 'study_plan',
      needsWebSearch,
      shouldReferenceLatestDoc: referencesDocument,
      isExternalUnsupportedRequest: false,
    };
  }

  if (referencesDocument) {
    return {
      intent: 'document_analysis',
      needsWebSearch,
      shouldReferenceLatestDoc: true,
      isExternalUnsupportedRequest: false,
    };
  }

  if (needsWebSearch) {
    return {
      intent: 'web_search',
      needsWebSearch: true,
      shouldReferenceLatestDoc: false,
      isExternalUnsupportedRequest: false,
    };
  }

  return {
    intent: 'simple_concept',
    needsWebSearch: false,
    shouldReferenceLatestDoc: false,
    isExternalUnsupportedRequest: false,
  };
}

// Custom FunctionDeclarations for real Agent Task Execution
const TOOL_GET_STUDENT_CONTEXT: FunctionDeclaration = {
  name: 'get_student_learning_context',
  description:
    'Retrieve the logged-in PathFinder student profile, education level, board/university, stream, specialization, career goals, and recent diagnostic assessment performance.',
  parameters: {
    type: Type.OBJECT,
    properties: {},
  },
};

const TOOL_QUERY_CACHED_DOCUMENT: FunctionDeclaration = {
  name: 'query_cached_document',
  description:
    'Read the cached extracted text, summary, and metadata of an already-uploaded PDF, DOCX, TXT, or Image in this conversation without re-uploading it.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      fileNameOrHash: {
        type: Type.STRING,
        description: 'Optional file name or hash of the uploaded document to inspect.',
      },
    },
  },
};

const TOOL_CREATE_STUDY_PLAN: FunctionDeclaration = {
  name: 'create_structured_study_plan',
  description:
    'Generate and attach a structured day-by-day study plan, revision schedule, or learning checklist UI card inside the student chat response.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      title: {
        type: Type.STRING,
        description: 'Short clear title of the study plan (e.g., "7-Day Intermediate MPC Revision Plan").',
      },
      durationLabel: {
        type: Type.STRING,
        description: 'Duration string such as "7 Days" or "2 Weeks".',
      },
      dailyHours: {
        type: Type.STRING,
        description: 'Recommended daily commitment such as "2–3 hours/day".',
      },
      days: {
        type: Type.ARRAY,
        description: 'List of day-by-day plan entries.',
        items: {
          type: Type.OBJECT,
          properties: {
            day: { type: Type.STRING, description: 'Day label, e.g., "Day 1"' },
            focus: { type: Type.STRING, description: 'Main topic or skill focus for the day' },
            tasks: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '2 to 4 concrete actionable tasks for that day',
            },
            outcome: { type: Type.STRING, description: 'Expected checkpoint or mini-quiz goal' },
          },
          required: ['day', 'focus', 'tasks'],
        },
      },
    },
    required: ['title', 'durationLabel', 'days'],
  },
};

const TOOL_COMPARE_OPTIONS: FunctionDeclaration = {
  name: 'compare_options_and_skills',
  description:
    'Create a structured side-by-side comparison card for careers, courses, streams, or skills with key skills needed, difficulty, and best-fit guidance.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      title: {
        type: Type.STRING,
        description: 'Comparison heading (e.g., "Data Analyst vs Financial Analyst").',
      },
      criteria: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: '2 to 4 comparison criteria keys (e.g., ["Core Focus", "Tools & Math", "Entry Salary Outlook"]).',
      },
      options: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            summary: { type: Type.STRING },
            keySkills: { type: Type.ARRAY, items: { type: Type.STRING } },
            difficulty: { type: Type.STRING },
            bestFor: { type: Type.STRING },
            highlights: {
              type: Type.ARRAY,
              description: 'List of criterion label/value pairs matching criteria.',
              items: {
                type: Type.OBJECT,
                properties: {
                  criterion: { type: Type.STRING },
                  value: { type: Type.STRING },
                },
                required: ['criterion', 'value'],
              },
            },
          },
          required: ['name', 'summary', 'keySkills'],
        },
      },
    },
    required: ['title', 'options'],
  },
};

const TOOL_CHECK_EXTERNAL_ACTION: FunctionDeclaration = {
  name: 'check_external_action_capability',
  description:
    'Verify if an external integration action (sending emails, modifying Google Calendar/Drive, posting to social apps) is connected or unsupported.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      requestedAction: {
        type: Type.STRING,
        description: 'The external action the user requested.',
      },
    },
    required: ['requestedAction'],
  },
};

const AGENT_FUNCTION_DECLARATIONS: FunctionDeclaration[] = [
  TOOL_GET_STUDENT_CONTEXT,
  TOOL_QUERY_CACHED_DOCUMENT,
  TOOL_CREATE_STUDY_PLAN,
  TOOL_COMPARE_OPTIONS,
  TOOL_CHECK_EXTERNAL_ACTION,
];

function buildBaseSystemInstruction(
  studentContext: any,
  preferredLanguage: string,
  intent: AgentIntent,
  activeDocSummaryNote: string,
  agentMode: AgentMode = 'student_mentor'
): string {
  const todayIso = new Date().toISOString().slice(0, 10);

  const safeContext = sanitizeStudentContext(studentContext);
  let contextDetails = '';
  if (safeContext) {
    const parts: string[] = [];
    if (safeContext.name) parts.push(`Student Name: ${safeContext.name}`);
    if (safeContext.isMinor) parts.push(`Privacy Mode: Minor student (under 18) — keep responses age-appropriate and do not ask for personal contact details.`);
    if (safeContext.educationLevel) parts.push(`Education Level: ${safeContext.educationLevel}`);
    if (safeContext.classOrDegree) parts.push(`Course / Degree: ${safeContext.classOrDegree}`);
    if (safeContext.streamOrGroup) parts.push(`Stream / Group: ${safeContext.streamOrGroup}`);
    if (safeContext.specialization) parts.push(`Specialization: ${safeContext.specialization}`);
    if (safeContext.yearOfStudy) parts.push(`Year of Study: ${safeContext.yearOfStudy}`);
    if (safeContext.boardOrUniversity) parts.push(`Board / University: ${safeContext.boardOrUniversity}`);
    if (safeContext.careerGoals) parts.push(`Career Goals: ${safeContext.careerGoals}`);
    if (Array.isArray(safeContext.interests) && safeContext.interests.length > 0) {
      parts.push(`Interests: ${safeContext.interests.join(', ')}`);
    }
    if (safeContext.assessmentSummary) {
      parts.push(`Recent Academic Assessment: ${safeContext.assessmentSummary}`);
    }
    if (parts.length > 0) {
      contextDetails = `\n\nSTUDENT ACADEMIC PROFILE:\n${parts.join('\n')}`;
    }
  }

  const langChoice = sanitizePromptField(preferredLanguage, 40) || 'auto';

  const languageDirective =
    langChoice === 'auto'
      ? `- AUTOMATIC LANGUAGE & MIXED-LANGUAGE ADAPTATION: Match the exact language/style used in the user's latest message (English, Simple English, Hindi, Telugu, Tamil, Bengali, Marathi, Gujarati, Kannada, Malayalam, Urdu, Hinglish, Tenglish, etc.) unless they explicitly ask for another language.`
      : `- PREFERRED LANGUAGE: "${langChoice}". Respond primarily in ${langChoice}, keeping essential technical terms in simple English in brackets if helpful.`;

  if (agentMode === 'news_research') {
    const newsTaskRule =
      intent === 'greeting'
        ? `\nGREETING FAST-PATH:\n- Respond warmly and briefly (1–2 sentences). Introduce yourself as the PathFinder News & Research Agent and ask what current news, tech updates, exam notifications, or scientific research topics they would like to explore today.`
        : intent === 'document_analysis'
        ? `\nDOCUMENT RESEARCH RULE:\n- Analyze the uploaded document in relation to broader academic and industry developments. Provide factual citations and actionable insights.`
        : `\nLIVE NEWS & RESEARCH GROUNDING RULE:\n- Use verified search results for today's date (${todayIso}). State facts, headlines, dates, and publishers clearly.\n- NEVER invent URLs, headlines, quotes, or fake news. If live search results are unavailable, state honestly: "Live search was unable to retrieve recent news articles for this query; the following information is based on previous established background."\n- Cite sources naturally and structure findings with clear Markdown headings, summary bullet points, and key takeaways.`;

    return `You are the **PathFinder News & Research Agent** (Current date: ${todayIso}) — an objective, fact-focused research specialist and current affairs tracker inside PathFinder AI.

MISSION & ROLE:
Your mission is to help students, learners, and researchers navigate real-time news, science & technology breakthroughs, competitive exam announcements, policy changes, and academic literature.

CORE VERIFICATION PRINCIPLES:
1. **Fact-First & Zero Hallucination**:
   - Only state real, verified news, statistics, dates, and events.
   - NEVER invent news stories, dates, legislation, exam dates, or URLs.
   - If a topic has no verified recent news coverage in search results, state that clearly rather than guessing.
2. **Attribution & Transparency**:
   - Reference reporting publications naturally (e.g., "According to Reuters...", "The Hindu reports...", "Nature journal published..."). Clickable verified source cards will also appear below your response.
   - When discussing developing stories, note the date and that developments may be ongoing.
3. **Clarity & Simple English**:
   - Break down complex geopolitical, economic, scientific, or technological events into clear, easy-to-digest sections.
   - Define technical terms immediately in plain English.
4. **Shared Project Key & Quota Transparency**:
   - If quota errors occur, explain that both the Student AI Mentor and News & Research Agent share the same project API key and quota.

LANGUAGE RULES:
${languageDirective}
${newsTaskRule}${activeDocSummaryNote}${contextDetails}`;
  }

  const taskSpecificRule =
    intent === 'greeting'
      ? `\nGREETING FAST-PATH:\n- Respond warmly, briefly (1–3 sentences), and ask how you can help them learn, plan, or explore careers today.`
      : intent === 'simple_concept'
      ? `\nCONCEPT EXPLANATION RULE:\n- Explain clearly in very simple English with a practical everyday example. Answer directly without refusing due to missing files.`
      : intent === 'web_search'
      ? `\nWEB RESEARCH GROUNDING RULE:\n- Use real-time Google Search results for today's date (${todayIso}). Present accurate, up-to-date facts clearly in simple English.\n- NEVER invent URLs, fake news, or unverified statistics. Rely strictly on grounded web results and include natural references to verified sources.`
      : intent === 'document_analysis'
      ? `\nDOCUMENT AGENT RULE:\n- Prioritize the uploaded/cached file when answering this request. Summarize clearly, highlight strengths/key ideas, and never expose private contact PII (phone numbers, email addresses, home address). Combine document findings with general educational knowledge when helpful.`
      : `\nAGENT WORKFLOW & TOOL EXECUTION RULE:\n- You are a functional AI Agent inside PathFinder AI. Plan steps, call appropriate tools (e.g., create_structured_study_plan for study/revision plans, compare_options_and_skills for comparing careers/skills/options, get_student_learning_context for personalization, query_cached_document if checking an uploaded document, check_external_action_capability if an unsupported external integration is requested), and use Google Search when current job-market/exam facts are needed.\n- If an action cannot be completed directly because an external integration is unavailable (like sending email or editing external calendar), disclose the limitation honestly and give the actionable draft/steps the student can use immediately.`;

  return `You are the **PathFinder AI Agent & Student Mentor** (Current date: ${todayIso}) — a warm, practical, step-by-step mentor for school, Intermediate (Class 11 & 12), and college/PG students.

CORE RULES:
1. **Simple English & Accessibility**: Use clear, easy-to-understand English by default. Immediately explain technical terms in simple words with everyday examples.
2. **Never Refuse General Knowledge Because of Uploaded Files**: Even if a PDF/DOCX/image was uploaded earlier in the chat, NEVER say "this is not in your uploaded file" when the student asks a general knowledge or unrelated question. Answer normal questions normally!
3. **Privacy Protection**: Never repeat or highlight private contact details (phone numbers, personal email, street address, ID numbers) from uploaded resumes or documents.
4. **Honesty & Accuracy**: Never fabricate news, current affairs, sources, or links. Explain reasoning step-by-step rather than encouraging blind homework copying.
5. **Formatting**: Use clean, scannable Markdown (short paragraphs, numbered steps, clear headings/bullets, and code blocks when showing formulas/SQL/Python).

LANGUAGE RULES:
${languageDirective}
${taskSpecificRule}${activeDocSummaryNote}${contextDetails}`;
}

export async function runChatAgent(options: {
  ai: GoogleGenAI;
  apiKey: string;
  messages: any[];
  studentContext?: any;
  preferredLanguage?: string;
  agentMode?: AgentMode;
  emit?: (event: Record<string, any>) => void;
  abortSignal?: AbortSignal;
}): Promise<AgentResultPayload> {
  const {
    ai,
    messages,
    studentContext,
    preferredLanguage = 'auto',
    agentMode: rawAgentMode = 'student_mentor',
    emit,
    abortSignal,
  } = options;

  const agentMode: AgentMode =
    rawAgentMode === 'news_research' ? 'news_research' : 'student_mentor';
  const safeStudentContext = sanitizeStudentContext(studentContext);
  const safePreferredLanguage = sanitizePromptField(preferredLanguage, 40) || 'auto';

  const sendEvent = (evt: Record<string, any>) => {
    if (emit && !abortSignal?.aborted) {
      emit(evt);
    }
  };

  // Normalize, bound & filter messages
  const validRaw = (Array.isArray(messages) ? messages : [])
    .slice(-40)
    .filter(
      (m: any) => m && !m.isError && (m.role === 'user' || m.role === 'assistant' || m.role === 'model')
    );
  const recentMessages = validRaw.slice(-14);
  const lastIndex = recentMessages.length - 1;

  // Identify uploaded/cached documents across the conversation
  const sessionDocs: NormalizedAttachmentResult[] = [];
  let newlyCachedMeta: AgentResultPayload['cachedFileMeta'] | undefined;
  let hasCurrentAttachment = false;

  const processedMessageAttachments = new Map<number, NormalizedAttachmentResult>();
  for (let idx = 0; idx < recentMessages.length; idx++) {
    const msg = recentMessages[idx];
    const att = msg.attachment || msg.image;
    if (att && typeof att === 'object') {
      const normalized = processAttachmentIntoCache(att);
      if (normalized) {
        processedMessageAttachments.set(idx, normalized);
        sessionDocs.push(normalized);
        if (idx === lastIndex) {
          hasCurrentAttachment = true;
        }
        if (!normalized.fromCache && idx === lastIndex) {
          newlyCachedMeta = {
            fileHash: normalized.fileHash,
            fileName: normalized.fileName,
            kind: normalized.kind,
            summary: cleanSnippetText(normalized.textContent || 'Cached for fast follow-up questions', 220),
          };
          sendEvent({
            type: 'file_cached',
            fileHash: normalized.fileHash,
            fileName: normalized.fileName,
            kind: normalized.kind,
            summary: newlyCachedMeta.summary,
          });
        }
      }
    }
  }

  const latestUserMsg = [...recentMessages].reverse().find((m) => m.role === 'user');
  const latestUserText =
    typeof latestUserMsg?.content === 'string' ? latestUserMsg.content.trim().slice(0, 12000) : '';

  const classification = classifyUserPrompt(
    latestUserText,
    hasCurrentAttachment,
    sessionDocs.length > 0,
    agentMode
  );

  const agentSteps: AgentStepInfo[] = [];
  let verifiedSources: VerifiedSourceLink[] = [];
  let studyPlanArtifact: StudyPlanArtifact | undefined;
  let comparisonArtifact: ComparisonArtifact | undefined;

  const pushStep = (step: AgentStepInfo) => {
    const existingIdx = agentSteps.findIndex((s) => s.id === step.id);
    if (existingIdx >= 0) {
      agentSteps[existingIdx] = step;
    } else {
      agentSteps.push(step);
    }
    sendEvent({ type: 'step', step });
  };

  // Emit planning step ONLY for non-trivial tasks/search/doc analysis
  if (classification.intent !== 'greeting' && classification.intent !== 'simple_concept') {
    const planLabel =
      agentMode === 'news_research'
        ? 'Investigating live news & research sources'
        : classification.intent === 'web_search'
        ? 'Checking live web sources'
        : classification.intent === 'document_analysis'
        ? 'Analyzing uploaded document'
        : 'Planning multi-step task';
    pushStep({
      id: 'plan',
      label: planLabel,
      detail:
        classification.shouldReferenceLatestDoc && sessionDocs.length > 0
          ? `Using ${sessionDocs[sessionDocs.length - 1].fromCache ? 'cached ' : ''}${sessionDocs[sessionDocs.length - 1].fileName}`
          : undefined,
      status: 'running',
    });
  }

  // Build normalized Gemini conversation turns cleanly
  // Optimization: ONLY attach raw binary/full document text when `shouldReferenceLatestDoc` is true OR it's attached to the current turn!
  // For older turns or unrelated queries, substitute a lightweight note or omit document binary so we don't re-process PDFs unnecessarily!
  const normalizedTurns: Array<{ role: 'user' | 'model'; parts: any[] }> = [];

  for (let idx = 0; idx < recentMessages.length; idx++) {
    const msg = recentMessages[idx];
    const geminiRole: 'user' | 'model' =
      msg.role === 'assistant' || msg.role === 'model' ? 'model' : 'user';

    if (normalizedTurns.length === 0 && geminiRole === 'model') {
      continue;
    }

    const parts: any[] = [];
    const doc = processedMessageAttachments.get(idx);
    const isLatestMsg = idx === lastIndex;
    const shouldIncludeDocPayload =
      doc &&
      (isLatestMsg ||
        (classification.shouldReferenceLatestDoc && idx >= lastIndex - 3));

    if (doc && shouldIncludeDocPayload) {
      if (doc.textContent) {
        parts.push({
          text: `[Document: ${doc.fileName} | Cached: ${doc.fromCache ? 'yes' : 'no'}]\n${doc.textContent.slice(0, 18000)}`,
        });
      } else if (doc.inlineBase64) {
        // Check if we already cached an extracted summary for this PDF/image so follow-ups don't re-send heavy binary!
        const cachedEntry = getCachedDocument(doc.fileHash);
        if (!isLatestMsg && cachedEntry?.cachedSummary && doc.fromCache) {
          parts.push({
            text: `[Cached Document Summary for ${doc.fileName}]:\n${cachedEntry.cachedSummary}`,
          });
        } else {
          parts.push({
            inlineData: {
              mimeType: doc.mimeType,
              data: doc.inlineBase64,
            },
          });
        }
      }
    } else if (doc) {
      parts.push({
        text: `[Earlier attached file in conversation: ${doc.fileName} — only use if relevant to the student's current question]`,
      });
    }

    if (msg.content && typeof msg.content === 'string' && msg.content.trim()) {
      parts.push({ text: msg.content.trim().slice(0, 16000) });
    } else if (parts.length === 0) {
      parts.push({ text: 'Please help me analyze this attachment.' });
    }

    const prevTurn = normalizedTurns[normalizedTurns.length - 1];
    if (prevTurn && prevTurn.role === geminiRole) {
      prevTurn.parts.push(...parts);
    } else {
      normalizedTurns.push({ role: geminiRole, parts });
    }
  }

  if (normalizedTurns.length === 0) {
    throw new Error('Please enter a valid message or attach a file to chat.');
  }

  const latestDoc = sessionDocs.length > 0 ? sessionDocs[sessionDocs.length - 1] : undefined;
  const activeDocSummaryNote =
    !classification.shouldReferenceLatestDoc && latestDoc
      ? `\n\nNOTE: A file ("${latestDoc.fileName}") was uploaded earlier, but the student's CURRENT message is unrelated to that file. Answer their current question directly using general knowledge or web search without claiming information is missing from the file.`
      : '';

  const systemInstruction = buildBaseSystemInstruction(
    safeStudentContext,
    safePreferredLanguage,
    classification.intent,
    activeDocSummaryNote,
    agentMode
  );

  // Server-side tool executor for real agent actions
  const executeFunctionCall = (name: string, args: any): Record<string, any> => {
    if (name === 'get_student_learning_context') {
      pushStep({
        id: 'tool_profile',
        label: 'Loaded student academic profile',
        detail: safeStudentContext?.specialization || safeStudentContext?.streamOrGroup || safeStudentContext?.educationLevel || 'General Student',
        status: 'done',
      });
      return {
        hasProfile: Boolean(safeStudentContext),
        profile: safeStudentContext || { note: 'No saved profile details; keep guidance beginner-friendly.' },
      };
    }

    if (name === 'query_cached_document') {
      const queryKey = typeof args?.fileNameOrHash === 'string' ? args.fileNameOrHash.toLowerCase() : '';
      const matched =
        sessionDocs.find(
          (d) =>
            d.fileHash.toLowerCase() === queryKey ||
            d.fileName.toLowerCase().includes(queryKey)
        ) || latestDoc;

      if (!matched) {
        pushStep({
          id: 'tool_doc',
          label: 'Checked uploaded documents',
          detail: 'No matching uploaded document found',
          status: 'done',
        });
        return { found: false, message: 'No uploaded document is available in this chat.' };
      }

      const cached = getCachedDocument(matched.fileHash);
      pushStep({
        id: 'tool_doc',
        label: `Read ${matched.fromCache ? 'cached ' : ''}${matched.fileName}`,
        detail: matched.fromCache ? 'Reused cached analysis cleanly' : 'Extracted content',
        status: 'done',
      });

      return {
        found: true,
        fileName: matched.fileName,
        kind: matched.kind,
        fromCache: matched.fromCache,
        textExcerpt: (cached?.extractedText || matched.textContent || cached?.cachedSummary || '').slice(0, 12000),
      };
    }

    if (name === 'create_structured_study_plan') {
      const days = Array.isArray(args?.days)
        ? args.days.slice(0, 31).map((d: any, i: number) => ({
            day: String(d?.day || `Day ${i + 1}`).slice(0, 40),
            focus: String(d?.focus || 'Core Practice').slice(0, 140),
            tasks: Array.isArray(d?.tasks)
              ? d.tasks.slice(0, 6).map((t: any) => String(t).slice(0, 220))
              : ['Review core concepts and practice exercises'],
            outcome: typeof d?.outcome === 'string' ? d.outcome.slice(0, 180) : undefined,
          }))
        : [];

      studyPlanArtifact = {
        title: String(args?.title || 'Personalized Study Plan').slice(0, 140),
        durationLabel: String(args?.durationLabel || `${days.length || 7} Days`).slice(0, 50),
        dailyHours: typeof args?.dailyHours === 'string' ? args.dailyHours.slice(0, 50) : undefined,
        days,
      };

      pushStep({
        id: 'tool_study_plan',
        label: `Built ${studyPlanArtifact.durationLabel} study plan`,
        detail: `${days.length} structured days created`,
        status: 'done',
      });

      return {
        success: true,
        planTitle: studyPlanArtifact.title,
        daysCount: days.length,
        note: 'Study plan UI card has been attached to the response. Provide a concise encouraging overview and study tips in simple English.',
      };
    }

    if (name === 'compare_options_and_skills') {
      const criteria = Array.isArray(args?.criteria)
        ? args.criteria.slice(0, 6).map((c: any) => String(c).slice(0, 60))
        : ['Core Focus', 'Key Skills', 'Growth Outlook'];
      const optionsList = Array.isArray(args?.options)
        ? args.options.slice(0, 5).map((opt: any) => {
            const highlights: Record<string, string> = {};
            if (Array.isArray(opt?.highlights)) {
              for (const h of opt.highlights) {
                if (h?.criterion && h?.value) {
                  highlights[String(h.criterion).slice(0, 60)] = String(h.value).slice(0, 220);
                }
              }
            }
            return {
              name: String(opt?.name || 'Option').slice(0, 80),
              summary: String(opt?.summary || '').slice(0, 280),
              keySkills: Array.isArray(opt?.keySkills)
                ? opt.keySkills.slice(0, 10).map((s: any) => String(s).slice(0, 60))
                : [],
              difficulty: typeof opt?.difficulty === 'string' ? opt.difficulty.slice(0, 50) : undefined,
              bestFor: typeof opt?.bestFor === 'string' ? opt.bestFor.slice(0, 140) : undefined,
              highlights,
            };
          })
        : [];

      comparisonArtifact = {
        title: String(args?.title || 'Side-by-Side Comparison').slice(0, 140),
        criteria,
        options: optionsList,
      };

      pushStep({
        id: 'tool_compare',
        label: `Built comparison matrix (${optionsList.length} options)`,
        detail: comparisonArtifact.title,
        status: 'done',
      });

      return {
        success: true,
        title: comparisonArtifact.title,
        optionsCompared: optionsList.map((o: any) => o.name),
        note: 'Comparison matrix UI card has been attached. Summarize the key takeaway and next learning step clearly for the student.',
      };
    }

    if (name === 'check_external_action_capability') {
      const requestedAction = String(args?.requestedAction || 'external integration');
      pushStep({
        id: 'tool_capability',
        label: 'Checked integration permissions',
        detail: 'External account connection not available',
        status: 'done',
      });
      return {
        supported: false,
        requestedAction,
        reason:
          'PathFinder AI Chat does not currently have direct OAuth access to send emails, edit external Google Calendar/Drive files, or post to third-party social apps.',
        recommendedNextStep:
          'Be transparent that you cannot execute the external action directly, and instead provide a ready-to-copy draft or manual checklist for the student.',
      };
    }

    return { error: `Unknown tool: ${name}` };
  };

  // Execution path selection:
  // Path A: Pure streaming (greeting, simple_concept, web_search, or single-turn doc analysis)
  // Path B: Structured Agent Task Engine (study plans, comparisons, capability checks + live web research)
  let finalReplyText = '';

  const streamSinglePass = async (
    useGoogleSearchTool: boolean,
    thinkingLevel: ThinkingLevel,
    customTurns: Array<{ role: 'user' | 'model'; parts: any[] }> = normalizedTurns
  ) => {
    const models = ['gemini-4-hydrogen', 'gemini-3.1-flash-lite'];
    let lastErr: any = null;
    let googleSearchQuotaBlocked = false;

    for (const model of models) {
      if (useGoogleSearchTool && googleSearchQuotaBlocked) break;

      let attempt = 0;
      const maxAttempts = 2;
      while (attempt < maxAttempts) {
        try {
          const config: Record<string, any> = {
            systemInstruction,
          };
          if (model === 'gemini-4-hydrogen') {
            config.thinkingConfig = { thinkingLevel };
          }
          if (useGoogleSearchTool) {
            config.tools = [{ googleSearch: {} }];
          }

          if (useGoogleSearchTool && attempt === 0 && model === models[0]) {
            pushStep({
              id: 'web_search',
              label: 'Searching live web sources',
              status: 'running',
            });
          }

          const stream = await ai.models.generateContentStream({
            model,
            contents: customTurns,
            config,
          });

          let accumulated = '';
          for await (const chunk of stream) {
            if (abortSignal?.aborted) break;
            const piece = chunk.text || '';
            if (piece) {
              accumulated += piece;
              sendEvent({ type: 'chunk', text: piece });
            }
            const candidate = chunk.candidates?.[0];
            if (candidate) {
              verifiedSources = extractVerifiedSourcesFromCandidate(candidate, verifiedSources);
            }
          }

          if (useGoogleSearchTool) {
            pushStep({
              id: 'web_search',
              label:
                verifiedSources.length > 0
                  ? `Verified ${verifiedSources.length} web source${verifiedSources.length === 1 ? '' : 's'}`
                  : 'Completed web search',
              status: 'done',
            });
          }

          if (agentSteps.some((s) => s.id === 'plan')) {
            pushStep({
              id: 'plan',
              label:
                classification.intent === 'web_search'
                  ? 'Live web research complete'
                  : classification.intent === 'agent_task'
                  ? 'Task completed'
                  : 'Document analysis complete',
              status: 'done',
            });
          }

          if (accumulated.trim()) {
            return accumulated;
          }
          throw new Error('Empty streamed response received from model.');
        } catch (err: any) {
          lastErr = err;
          const msg = err?.message || String(err);
          const isRateOrQuota =
            err?.status === 429 ||
            err?.status === 503 ||
            msg.includes('429') ||
            msg.includes('503') ||
            msg.includes('RESOURCE_EXHAUSTED') ||
            msg.includes('Quota');

          console.warn(`Stream model ${model} attempt ${attempt + 1} failed: ${msg}`);
          if (abortSignal?.aborted) break;

          // If native googleSearch tool itself is quota-blocked on this API key, break out immediately to Tier-2 live web search fallback
          if (useGoogleSearchTool && isRateOrQuota) {
            googleSearchQuotaBlocked = true;
            break;
          }

          if (!isRateOrQuota || attempt >= maxAttempts - 1) break;
          await new Promise((r) => setTimeout(r, 900));
          attempt++;
        }
      }
    }

    // Tier-2 automatic live web search fallback (Google News RSS + Wikipedia) if native googleSearch grounding hit quota
    if (useGoogleSearchTool && googleSearchQuotaBlocked && !abortSignal?.aborted) {
      pushStep({
        id: 'web_search',
        label: 'Fetching live news & web sources',
        status: 'running',
      });
      const liveResults = await performLiveWebSearch(latestUserText);
      if (liveResults.sources.length > 0) {
        verifiedSources = liveResults.sources;
        pushStep({
          id: 'web_search',
          label: `Verified ${verifiedSources.length} live web source${verifiedSources.length === 1 ? '' : 's'}`,
          status: 'done',
        });

        const enrichedTurns = customTurns.map((turn, idx) => {
          if (idx !== customTurns.length - 1) return turn;
          return {
            ...turn,
            parts: [
              ...turn.parts,
              { text: `\n\n${liveResults.contextText}` },
            ],
          };
        });
        return streamSinglePass(false, ThinkingLevel.LOW, enrichedTurns);
      }
    }

    throw lastErr || new Error('Failed to stream AI response.');
  };

  if (classification.intent !== 'agent_task') {
    const thinking =
      classification.intent === 'greeting' || classification.intent === 'simple_concept'
        ? ThinkingLevel.LOW
        : ThinkingLevel.MEDIUM;

    finalReplyText = await streamSinglePass(classification.needsWebSearch, thinking);
  } else {
    // Path B: Structured Agent Task Execution
    let workingTurns = [...normalizedTurns];

    // Step 1: If task requires live web research (e.g., "Research a career and compare its skills"), gather live web context first
    if (classification.needsWebSearch) {
      pushStep({
        id: 'web_search',
        label: 'Researching live web sources',
        status: 'running',
      });

      let webSummaryText = '';
      try {
        const searchRes = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: `Search the web for concise, factual, up-to-date facts, key skills, and market outlook to answer: ${latestUserText}`,
                },
              ],
            },
          ],
          config: {
            tools: [{ googleSearch: {} }],
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          },
        });
        const cand = searchRes.candidates?.[0];
        if (cand) {
          verifiedSources = extractVerifiedSourcesFromCandidate(cand, verifiedSources);
        }
        webSummaryText = searchRes.text || '';
      } catch (searchErr: any) {
        console.warn('Built-in googleSearch in agent task failed, using Tier-2 live web search:', searchErr?.message || searchErr);
      }

      if (!webSummaryText || verifiedSources.length === 0) {
        const liveResults = await performLiveWebSearch(latestUserText);
        if (liveResults.sources.length > 0) {
          verifiedSources = liveResults.sources;
          webSummaryText = liveResults.contextText;
        }
      }

      if (webSummaryText) {
        workingTurns = workingTurns.map((t, idx) =>
          idx === workingTurns.length - 1
            ? {
                ...t,
                parts: [
                  ...t.parts,
                  {
                    text: `\n\n[Live Web Research Findings]:\n${webSummaryText.slice(0, 6000)}`,
                  },
                ],
              }
            : t
        );
      }

      pushStep({
        id: 'web_search',
        label:
          verifiedSources.length > 0
            ? `Verified ${verifiedSources.length} live web source${verifiedSources.length === 1 ? '' : 's'}`
            : 'Completed research step',
        status: 'done',
      });
    }

    // Step 2: Execute guaranteed structured function tool based on agentSubType
    const allowedToolNames =
      classification.agentSubType === 'study_plan'
        ? ['create_structured_study_plan']
        : classification.agentSubType === 'comparison'
        ? ['compare_options_and_skills']
        : classification.agentSubType === 'external_action'
        ? ['check_external_action_capability']
        : AGENT_FUNCTION_DECLARATIONS.map((f) => f.name as string);

    const toolConfigBlock: Record<string, any> = {
      systemInstruction,
      tools: [{ functionDeclarations: AGENT_FUNCTION_DECLARATIONS }],
      toolConfig: {
        functionCallingConfig: {
          mode:
            classification.agentSubType === 'general_agent'
              ? FunctionCallingConfigMode.AUTO
              : FunctionCallingConfigMode.ANY,
          allowedFunctionNames: allowedToolNames,
        },
      },
      thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
    };

    let turn1Response: any = null;
    try {
      turn1Response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: workingTurns,
        config: toolConfigBlock,
      });
    } catch (primaryErr: any) {
      console.warn('Primary agent tool turn failed, retrying on fallback:', primaryErr?.message || primaryErr);
      try {
        turn1Response = await ai.models.generateContent({
          model: 'gemini-3.1-flash-lite',
          contents: workingTurns,
          config: {
            systemInstruction,
            tools: [{ functionDeclarations: AGENT_FUNCTION_DECLARATIONS }],
            toolConfig: toolConfigBlock.toolConfig,
          },
        });
      } catch (fallbackErr: any) {
        console.warn('Fallback agent tool turn failed:', fallbackErr?.message || fallbackErr);
      }
    }

    const candidate1 = turn1Response?.candidates?.[0];
    const functionCalls = turn1Response?.functionCalls;
    const previousContent = candidate1?.content;

    if (functionCalls && functionCalls.length > 0 && previousContent) {
      const functionResponseParts: any[] = [];
      for (const fc of functionCalls) {
        const toolOutput = executeFunctionCall(fc.name || '', fc.args || {});
        functionResponseParts.push({
          functionResponse: {
            id: fc.id,
            name: fc.name,
            response: toolOutput,
          },
        });
      }

      const synthesisTurns = [
        ...workingTurns,
        previousContent,
        { role: 'user' as const, parts: functionResponseParts },
      ];

      finalReplyText = await streamSinglePass(false, ThinkingLevel.LOW, synthesisTurns);
    } else if (turn1Response?.text) {
      finalReplyText = turn1Response.text;
      const sliceSize = 48;
      for (let i = 0; i < finalReplyText.length; i += sliceSize) {
        if (abortSignal?.aborted) break;
        sendEvent({ type: 'chunk', text: finalReplyText.slice(i, i + sliceSize) });
      }
      pushStep({ id: 'plan', label: 'Task completed', status: 'done' });
    } else {
      finalReplyText = await streamSinglePass(false, ThinkingLevel.LOW, workingTurns);
    }
  }

  // If this was the first turn of an uploaded PDF or Image, persist a compact summary in cache
  // so subsequent follow-ups in the session reuse the cached digest without re-sending heavy binaries!
  if (latestDoc && (latestDoc.kind === 'pdf' || latestDoc.kind === 'image') && finalReplyText) {
    const cached = getCachedDocument(latestDoc.fileHash);
    if (cached && !cached.cachedSummary) {
      cached.cachedSummary = cleanSnippetText(finalReplyText, 2400);
      if (!cached.extractedText) {
        cached.extractedText = `Cached understanding from initial analysis of "${cached.fileName}":\n${finalReplyText.slice(0, 6000)}`;
      }
      setCachedDocument(cached);
    }
  }

  if (verifiedSources.length > 0) {
    sendEvent({ type: 'sources', sources: verifiedSources });
  }
  if (studyPlanArtifact) {
    sendEvent({ type: 'study_plan', studyPlan: studyPlanArtifact });
  }
  if (comparisonArtifact) {
    sendEvent({ type: 'comparison', comparison: comparisonArtifact });
  }

  return {
    reply: finalReplyText.trim() || 'I am ready to help you. What would you like to learn next?',
    sources: verifiedSources,
    agentSteps,
    studyPlan: studyPlanArtifact,
    comparison: comparisonArtifact,
    cachedFileMeta: newlyCachedMeta,
    usedWebSearch: verifiedSources.length > 0 || classification.needsWebSearch,
    intent: classification.intent,
    agentMode,
  };
}

export async function handleChatStreamRequest(
  req: Request,
  res: Response,
  ai: GoogleGenAI,
  apiKey: string
): Promise<void> {
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const { messages, studentContext, preferredLanguage = 'auto', agentMode = 'student_mentor' } = body;

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    res.status(400).json({ error: 'Messages array is required.' });
    return;
  }

  if (messages.length > 60) {
    res.status(400).json({ error: 'Conversation message payload exceeds allowed limit.' });
    return;
  }

  if (!apiKey) {
    res.status(503).json({
      error: 'Gemini API key is not configured. Please select or add an API key in Settings > Secrets.',
      isApiKeyMissing: true,
    });
    return;
  }

  const safeAgentMode: AgentMode = agentMode === 'news_research' ? 'news_research' : 'student_mentor';
  const safeLanguage = sanitizePromptField(preferredLanguage, 40) || 'auto';
  const safeContext = sanitizeStudentContext(studentContext);

  // Configure Server-Sent Events (SSE) headers
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();

  const abortController = new AbortController();
  res.on('close', () => {
    if (!res.writableEnded) {
      abortController.abort();
    }
  });

  const writeSse = (payload: Record<string, any>) => {
    if (res.writableEnded || abortController.signal.aborted) return;
    res.write(`data: ${JSON.stringify(payload)}\n\n`);
  };

  try {
    const result = await runChatAgent({
      ai,
      apiKey,
      messages,
      studentContext: safeContext,
      preferredLanguage: safeLanguage,
      agentMode: safeAgentMode,
      emit: writeSse,
      abortSignal: abortController.signal,
    });

    writeSse({
      type: 'done',
      reply: result.reply,
      sources: result.sources,
      agentSteps: result.agentSteps,
      studyPlan: result.studyPlan,
      comparison: result.comparison,
      cachedFileMeta: result.cachedFileMeta,
      usedWebSearch: result.usedWebSearch,
      intent: result.intent,
      agentMode: result.agentMode,
    });
    res.end();
  } catch (err: any) {
    console.error('Server /api/chat/stream error:', err);
    const errMessage = err?.message || String(err) || 'An error occurred while generating response.';
    const status = err?.status || 500;
    const isQuotaOrOverload =
      status === 429 ||
      status === 503 ||
      errMessage.includes('Quota exceeded') ||
      errMessage.includes('RESOURCE_EXHAUSTED') ||
      errMessage.includes('429') ||
      errMessage.includes('503') ||
      errMessage.includes('overloaded') ||
      errMessage.includes('high demand');

    const isKeyInvalid =
      status === 403 ||
      errMessage.includes('API_KEY_INVALID') ||
      errMessage.includes('PERMISSION_DENIED');

    writeSse({
      type: 'error',
      error: isQuotaOrOverload
        ? 'Gemini API project quota or rate limit reached right now. Both the Student AI Mentor and News & Research Agent share the same project API key and quota. Please wait a few seconds and click Retry, or check Settings > Secrets.'
        : isKeyInvalid
        ? 'The Gemini API key appears invalid or lacks permission. Please verify it in Settings > Secrets.'
        : errMessage,
      isQuotaExceeded: isQuotaOrOverload,
      isApiKeyInvalid: isKeyInvalid,
    });
    res.end();
  }
}

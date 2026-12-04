import { AdditionalSkillLesson, AdditionalSkillModule, QuizQuestion } from '../types';
import {
  buildCanonicalYouTubePlaylistUrl,
  buildCanonicalYouTubeWatchUrl,
  isValidYouTubePlaylistId,
  isValidYouTubeVideoId,
} from './youtubeValidation';

export interface YouTubePlaylistVideoItem {
  videoId: string;
  index: number;
  title: string;
  url: string;
  duration: string;
  durationMinutes: number;
  channelName: string;
}

export interface YouTubePlaylistCatalogData {
  playlistId: string;
  playlistUrl: string;
  playlistTitle: string;
  channelName: string;
  totalVideos: number;
  videos: YouTubePlaylistVideoItem[];
}

export interface SkillModuleSeedMeta {
  id: string;
  title: string;
  category: string;
  description: string;
  iconName: string;
  playlistKey?: string;
  playlistId?: string;
  playlistUrl?: string;
}

const NOISE_PHRASES = [
  /the coding box/gi,
  /apna college/gi,
  /shradha khapra/gi,
  /codewithharry/gi,
  /data with baraa/gi,
  /tally learning hub/gi,
  /thenewboston/gi,
  /statquest/gi,
  /freecodecamp\.org/gi,
  /freecodecamp/gi,
  /alex the analyst/gi,
  /krish naik/gi,
  /#powerbi course \d+/gi,
  /power bi course \d+/gi,
  /lecture\s*\d+\s*[:|-]?/gi,
  /class\s*-?\s*\d+\s*[:|-]?/gi,
  /part\s*-?\s*\d+/gi,
  /ep\.?\s*\d+/gi,
  /episode\s*\d+/gi,
  /video\s*\d+/gi,
  /\(\s*202[0-9](\s*-\s*2[0-9])?\s*\)/gi,
  /in hindi/gi,
  /step by step/gi,
  /for beginners/gi,
  /full course/gi,
  /complete course/gi,
];

export function extractCoreTopicFromVideoTitle(rawTitle: string, skillTitle: string): string {
  let cleaned = (rawTitle || '').trim();
  // Remove bracketed tags like [Hindi] or (2026)
  cleaned = cleaned.replace(/\[[^\]]+\]/g, ' ');
  for (const rx of NOISE_PHRASES) {
    cleaned = cleaned.replace(rx, ' ');
  }
  // Split on common YouTube title separators and take the most informative phrase(s)
  const segments = cleaned
    .split(/[|•—–]+/)
    .map((s) => s.replace(/^[:\-\s]+|[:\-\s]+$/g, '').trim())
    .filter((s) => s.length >= 3);

  if (segments.length === 0) {
    return (rawTitle || skillTitle).trim();
  }

  // Prefer the first substantive segment, or combine first two if the first is very short
  if (segments[0].length < 18 && segments[1]) {
    return `${segments[0]} — ${segments[1]}`.slice(0, 95);
  }
  return segments[0].slice(0, 95);
}

export function extractSubtopicsFromVideoTitle(
  rawTitle: string,
  coreTopic: string,
  skillTitle: string
): string[] {
  const parts: string[] = [];

  // Pull items inside parentheses e.g. "(ALL, FILTER, KEEPFILTERS)"
  const parenMatches = [...rawTitle.matchAll(/\(([^)]{3,70})\)/g)].map((m) => m[1]);
  for (const pm of parenMatches) {
    if (/202\d|hindi|english|playlist|course/i.test(pm)) continue;
    for (const piece of pm.split(/[,/&+]+/)) {
      const p = piece.trim();
      if (p.length >= 2 && p.length <= 36) parts.push(p);
    }
  }

  // Pull comma/& separated phrases from coreTopic and title segments
  const titleSegments = rawTitle
    .split(/[|,:&•—–]+/)
    .map((s) => s.replace(/^(lecture|lesson|part|ep|episode)\s*\d+\s*[:-]?/i, '').trim())
    .filter(
      (s) =>
        s.length >= 3 &&
        s.length <= 42 &&
        !/^(in hindi|for beginners|full course|complete course|the coding box|apna college|tally learning hub|shradha khapra)$/i.test(
          s
        )
    );

  for (const seg of titleSegments) {
    if (!parts.some((existing) => existing.toLowerCase() === seg.toLowerCase())) {
      parts.push(seg);
    }
  }

  if (parts.length < 3) {
    parts.push(`${coreTopic} Foundations`);
    parts.push(`${skillTitle} Practical Workflow`);
    parts.push('Verification & Common Edge Cases');
  }

  return parts.slice(0, 6);
}

const LETTERS: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];

function buildRotatingQuestion(
  id: string,
  rotationOffset: number,
  question: string,
  correctText: string,
  distractors: [string, string, string],
  explanation: string,
  hint: string
): QuizQuestion {
  const correctIdx = rotationOffset % 4;
  const arranged: string[] = [];
  let dIdx = 0;
  for (let i = 0; i < 4; i++) {
    if (i === correctIdx) {
      arranged.push(correctText);
    } else {
      arranged.push(distractors[dIdx++]);
    }
  }
  return {
    id,
    question,
    options: LETTERS.map((letter, i) => ({
      id: letter,
      text: arranged[i],
    })),
    correctAnswer: LETTERS[correctIdx],
    explanation,
    hint,
  };
}

function getDomainApplicationHint(category: string, skillTitle: string): string {
  const lower = `${category} ${skillTitle}`.toLowerCase();
  if (lower.includes('excel') || lower.includes('tally') || lower.includes('financ')) {
    return 'financial statements, commercial ledgers, and structured business reports';
  }
  if (lower.includes('sql') || lower.includes('database') || lower.includes('power bi')) {
    return 'enterprise datasets, KPI dashboards, and relational query workflows';
  }
  if (lower.includes('python') || lower.includes('java') || lower.includes('c ') || lower.includes('dsa') || lower.includes('web') || lower.includes('git')) {
    return 'production codebases, reproducible scripts, and modular software tasks';
  }
  if (lower.includes('bio') || lower.includes('lab') || lower.includes('microscopy') || lower.includes('life') || lower.includes('scientific')) {
    return 'laboratory protocols, empirical observation logs, and peer-reviewed research';
  }
  if (lower.includes('cad') || lower.includes('matlab') || lower.includes('cloud') || lower.includes('engineering')) {
    return 'engineering systems, technical simulations, and verified specifications';
  }
  return 'structured analytical projects and real-world professional deliverables';
}

export function buildLessonFromYouTubeVideo(
  moduleMeta: { id: string; title: string; category: string },
  playlistInfo: {
    playlistId: string;
    playlistUrl: string;
    playlistTitle: string;
    channelName: string;
  },
  video: YouTubePlaylistVideoItem,
  index: number,
  allVideos: YouTubePlaylistVideoItem[]
): AdditionalSkillLesson {
  const lessonNum = index + 1;
  const totalVideos = allVideos.length;
  const lessonId = `${moduleMeta.id}_v${lessonNum}_${video.videoId}`;
  const coreTopic = extractCoreTopicFromVideoTitle(video.title, moduleMeta.title);
  const subtopics = extractSubtopicsFromVideoTitle(video.title, coreTopic, moduleMeta.title);
  const channel = video.channelName || playlistInfo.channelName || 'YouTube Educator';
  const durationBadge = video.duration ? `${video.duration} (${video.durationMinutes} mins)` : `${video.durationMinutes} mins`;
  const prevTopic =
    index > 0 ? extractCoreTopicFromVideoTitle(allVideos[index - 1].title, moduleMeta.title) : null;
  const nextTopic =
    index < totalVideos - 1
      ? extractCoreTopicFromVideoTitle(allVideos[index + 1].title, moduleMeta.title)
      : null;
  const domainContext = getDomainApplicationHint(moduleMeta.category, moduleMeta.title);

  const sub1 = subtopics[0] || coreTopic;
  const sub2 = subtopics[1] || `${coreTopic} Workflow`;
  const sub3 = subtopics[2] || `${moduleMeta.title} Verification`;

  const whatIsIt = `Lesson ${lessonNum} of ${totalVideos} in ${moduleMeta.title} focuses directly on "${video.title}" taught by ${channel}. It breaks down ${coreTopic} (${subtopics.slice(0, 3).join(', ')}) so you master this exact video before moving forward.`;
  const whyImportant = prevTopic
    ? `Building on Lesson ${lessonNum - 1} (${prevTopic}), mastering ${coreTopic} equips you to apply ${moduleMeta.title} accurately across ${domainContext}.`
    : `As the opening video of ${playlistInfo.playlistTitle}, ${coreTopic} establishes the mental model and setup required for all subsequent lessons in ${moduleMeta.title}.`;
  const howItWorks = `Watch the full ${durationBadge} tutorial ("${video.title}"), follow each demonstration on ${sub1} and ${sub2} step by step, and validate your own output before continuing${nextTopic ? ` to Lesson ${lessonNum + 1} (${nextTopic})` : ' to the final course quiz'}.`;

  const quiz: QuizQuestion[] = [
    buildRotatingQuestion(
      `${lessonId}_q1`,
      index + 0,
      `In Lesson ${lessonNum} ("${coreTopic}"), what is the main topic taught in this video from ${channel}?`,
      `Applying ${coreTopic} (${sub1}) step by step within ${moduleMeta.title}`,
      [
        `Skipping ${coreTopic} and memorizing unrelated theory definitions`,
        `Replacing ${moduleMeta.title} tools with unverified manual guesswork`,
        `Bypassing Lesson ${lessonNum} to inspect only the final summary slide`,
      ],
      `Lesson ${lessonNum} corresponds directly to "${video.title}" by ${channel}, teaching ${coreTopic} in ${moduleMeta.title}.`,
      `Review the lesson title and watch section for Lesson ${lessonNum}.`
    ),
    buildRotatingQuestion(
      `${lessonId}_q2`,
      index + 1,
      `Which pair of subtopics is directly connected to "${coreTopic}" in Lesson ${lessonNum} of ${moduleMeta.title}?`,
      `${sub1} and ${sub2}`,
      [
        `Unrelated historical trivia and offline textbook indexing`,
        `Random trial-and-error edits without checking outputs`,
        `Ignoring ${moduleMeta.title} inputs and hardcoding dummy text`,
      ],
      `The mind map and video topics for "${video.title}" center on ${sub1} and ${sub2}.`,
      `Check the Mind Map branches for Lesson ${lessonNum}.`
    ),
    buildRotatingQuestion(
      `${lessonId}_q3`,
      index + 2,
      prevTopic
        ? `How does Lesson ${lessonNum} (${coreTopic}) connect to Lesson ${lessonNum - 1} (${prevTopic}) in this playlist sequence?`
        : `Why does "${coreTopic}" appear as Lesson 1 of ${totalVideos} in "${playlistInfo.playlistTitle}"?`,
      prevTopic
        ? `It extends the concepts introduced in ${prevTopic} into ${coreTopic}`
        : `It establishes the core foundation needed before advancing to later lessons in ${moduleMeta.title}`,
      [
        `It replaces everything learned earlier with an incompatible method`,
        `It is an unrelated bonus clip outside the ${moduleMeta.title} progression`,
        `It must only be studied after completing all ${totalVideos} lessons backwards`,
      ],
      prevTopic
        ? `Playlists follow a structured progression: Lesson ${lessonNum - 1} covers ${prevTopic}, preparing you directly for Lesson ${lessonNum} (${coreTopic}).`
        : `Starting with "${video.title}" builds the prerequisite foundation for all ${totalVideos} videos in ${playlistInfo.playlistTitle}.`,
      `Look at the playlist sequence in the Course Curriculum sidebar.`
    ),
    buildRotatingQuestion(
      `${lessonId}_q4`,
      index + 3,
      `When applying "${coreTopic}" practically in ${domainContext}, what is the most reliable verification habit?`,
      `Test ${sub1} on sample inputs and verify the result matches the expected ${coreTopic} behavior`,
      [
        `Assume the first draft is error-free without testing any sample values`,
        `Copy-paste outputs blindly without inspecting formatting or logic`,
        `Disable checks so warnings never appear during execution`,
      ],
      `Hands-on validation ensures your implementation of ${coreTopic} works reliably on real data and scenarios.`,
      `Review the Practical Hands-On Activity steps for Lesson ${lessonNum}.`
    ),
    buildRotatingQuestion(
      `${lessonId}_q5`,
      index + 4,
      `Before marking Lesson ${lessonNum} of ${totalVideos} (${durationBadge}) complete, what should you finish alongside watching "${video.title}"?`,
      `Reproduce the ${coreTopic} exercise yourself, check ${sub3}, and pass this 5-question check`,
      [
        `Close the video immediately after the first 10 seconds`,
        `Skip practical practice entirely because passive watching is enough`,
        `Rename the lesson file without running or checking any step`,
      ],
      `Combining the ${durationBadge} video walkthrough with hands-on reproduction of ${coreTopic} and this quiz locks in mastery.`,
      `Follow the 4-step workflow: Video -> Notes -> Practical Task -> Quiz.`
    ),
  ];

  const canonicalVideoUrl = isValidYouTubeVideoId(video.videoId)
    ? buildCanonicalYouTubeWatchUrl(video.videoId)
    : video.url;
  const canonicalPlaylistUrl = isValidYouTubePlaylistId(playlistInfo.playlistId)
    ? buildCanonicalYouTubePlaylistUrl(playlistInfo.playlistId)
    : playlistInfo.playlistUrl;
  const hasValidVideoId = isValidYouTubeVideoId(video.videoId);
  const hasValidPlaylistId = isValidYouTubePlaylistId(playlistInfo.playlistId);

  return {
    id: lessonId,
    title: `Lesson ${lessonNum}: ${video.title}`,
    durationMinutes: Math.max(1, video.durationMinutes || 15),
    summary: `Video ${lessonNum} of ${totalVideos} from "${playlistInfo.playlistTitle}" (${channel}, ${durationBadge}). Focuses on ${coreTopic} with concept notes, clickable mind map, 5 video-aligned MCQs, and a hands-on practical task.`,
    keyPoints: [
      `Direct Video ${lessonNum}/${totalVideos}: "${video.title}" (${durationBadge}) by ${channel}.`,
      `Core focus: ${coreTopic} (${subtopics.slice(0, 3).join(', ')}).`,
      `Hands-on task applying ${coreTopic} to ${domainContext}.`,
    ],
    contentSections: [
      {
        heading: `1. Video ${lessonNum} Focus: ${coreTopic}`,
        body: whatIsIt,
      },
      {
        heading: `2. Key Concepts Covered (${sub1} & ${sub2})`,
        body: `Within "${video.title}", ${channel} walks through ${subtopics.join(', ')}. ${whyImportant}`,
      },
      {
        heading: '3. Practical Execution & Sequence Checkpoint',
        body: howItWorks,
      },
    ],
    practicalExercise: `Recreate the demonstration from Video ${lessonNum} ("${video.title}") on ${coreTopic} using your own clean workspace example.`,
    practicalExerciseDetails: {
      objective: `Apply ${coreTopic} (${sub1}) hands-on following Lesson ${lessonNum} of ${totalVideos}.`,
      steps: [
        `Watch "${video.title}" (${durationBadge}) on YouTube by ${channel}.`,
        `Set up a clean practice file or workspace for ${coreTopic}.`,
        `Implement ${sub1} and ${sub2} step by step as demonstrated in the video.`,
        `Verify your output against ${sub3} and fix any edge-case errors.`,
      ],
      realLifeTask: `Build a small, verified working artifact demonstrating ${coreTopic} for ${domainContext}.`,
    },
    conceptNotes: {
      whatIsIt,
      whyImportant,
      howItWorks,
      stepByStep: [
        `Open Video ${lessonNum}/${totalVideos}: "${video.title}".`,
        `Note the key definitions and rules for ${sub1}.`,
        `Practice ${sub2} alongside the instructor's demonstration.`,
        `Verify your output and review Lesson ${lessonNum} takeaways before ${nextTopic ? `Lesson ${lessonNum + 1} (${nextTopic})` : 'the Course Final Quiz'}.`,
      ],
      keyTerms: [
        {
          term: coreTopic,
          definition: `Primary skill topic taught in Lesson ${lessonNum} of ${moduleMeta.title} (${channel}).`,
        },
        {
          term: sub1,
          definition: `Core component covered during "${video.title}" and reinforced in the practical exercise.`,
        },
        {
          term: sub2,
          definition: `Supporting technique used alongside ${sub1} in ${domainContext}.`,
        },
      ],
      realLifeExamples: [
        `Applying ${coreTopic} in ${domainContext}.`,
        `Validating ${sub1} workflows before scaling to multi-step ${moduleMeta.title} projects.`,
      ],
      whereUsed: [domainContext, `${moduleMeta.title} projects`, 'Technical interviews & academic assignments'],
      commonMistakesOrLimitations: [
        `Watching "${video.title}" passively without testing ${sub1} hands-on.`,
        `Skipping validation of ${sub2} before moving to ${nextTopic || 'the next module'}.`,
      ],
      recap: `Lesson ${lessonNum}/${totalVideos} ("${coreTopic}") builds practical mastery of ${sub1} and ${sub2} in ${moduleMeta.title}.`,
    },
    mindMap: {
      centralTopic: coreTopic.toUpperCase(),
      branches: [
        {
          title: 'Video Lesson Focus',
          subtopics: [coreTopic, sub1, `${channel} (${durationBadge})`],
        },
        {
          title: 'Core Concepts & Workflow',
          subtopics: [sub2, sub3, prevTopic ? `Follows: ${prevTopic}` : 'Course Starting Point'],
        },
        {
          title: 'Practice & Next Step',
          subtopics: [
            'Hands-on Replication',
            '5-Question Check',
            nextTopic ? `Next: ${nextTopic}` : 'Final Playlist Lesson',
          ],
        },
      ],
    },
    youtubeResources: [
      {
        language: 'English',
        title: video.title,
        channelName: channel,
        url: canonicalVideoUrl,
        topicCovered: `Lesson ${lessonNum} of ${totalVideos}: ${coreTopic}`,
        learningOrder: lessonNum,
        duration: video.duration,
        videoId: video.videoId,
        isVerified: hasValidVideoId,
        verificationLabel: video.duration
          ? `${video.duration} • Video ${lessonNum} of ${totalVideos}`
          : `Video ${lessonNum} of ${totalVideos}`,
      },
      {
        language: 'English',
        title: `${playlistInfo.playlistTitle} — Full Playlist (${totalVideos} Videos)`,
        channelName: playlistInfo.channelName || channel,
        url: canonicalPlaylistUrl,
        topicCovered: `Complete ${totalVideos}-video playlist sequence`,
        learningOrder: totalVideos,
        isVerified: hasValidPlaylistId,
        verificationLabel: `${totalVideos} Videos • Full Playlist`,
      },
    ],
    quiz,
    isCompleted: false,
  };
}

export function buildCourseModuleFromPlaylist(
  meta: SkillModuleSeedMeta,
  playlist: YouTubePlaylistCatalogData | null | undefined,
  errorMessage?: string
): AdditionalSkillModule {
  if (!playlist || !Array.isArray(playlist.videos) || playlist.videos.length === 0) {
    return {
      id: meta.id,
      title: meta.title,
      category: meta.category,
      description: meta.description,
      iconName: meta.iconName,
      playlistId: meta.playlistId,
      playlistUrl: meta.playlistUrl,
      loadError:
        errorMessage ||
        'Unable to retrieve YouTube playlist videos right now. Please retry syncing this playlist.',
      lessons: [],
      completedLessonsCount: 0,
      totalLessonsCount: 0,
    };
  }

  const lessons = playlist.videos.map((video, idx, arr) =>
    buildLessonFromYouTubeVideo(
      { id: meta.id, title: meta.title, category: meta.category },
      {
        playlistId: playlist.playlistId,
        playlistUrl: playlist.playlistUrl,
        playlistTitle: playlist.playlistTitle,
        channelName: playlist.channelName,
      },
      video,
      idx,
      arr
    )
  );

  return {
    id: meta.id,
    title: meta.title,
    category: meta.category,
    description: meta.description,
    iconName: meta.iconName,
    playlistId: playlist.playlistId,
    playlistUrl: playlist.playlistUrl,
    playlistTitle: playlist.playlistTitle,
    channelName: playlist.channelName,
    lessons,
    completedLessonsCount: 0,
    totalLessonsCount: lessons.length,
  };
}

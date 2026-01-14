// src/data/sessionsData.ts

// Status of a logged session
export type SessionStatus = 'in_progress' | 'completed';

// One logged set/row inside a session
export type LoggedRow = {
  skillId: string;
  value: string; // "5", "8", "10s", etc.
  form: string;  // "7"
  diff: string;  // "7"
};

// Full session object
export type Session = {
  id: string;
  createdAt: number;       // ⭐ renamed from date → createdAt
  status: SessionStatus;
  templateId?: string;
  mainSkillId: string | null;
  rows: LoggedRow[];
};

// In-memory store (resets on reload)
const SESSIONS: Session[] = [];

/**
 * Create & store a new session.
 */
export const createSession = (args: {
  status: SessionStatus;
  mainSkillId: string | null;
  rows: { skillId: string; value: string; form: string; diff: string }[];
  templateId?: string;
}): Session => {
  const session: Session = {
    id: `sess_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    createdAt: Date.now(),
    status: args.status,
    mainSkillId: args.mainSkillId,
    templateId: args.templateId,
    rows: args.rows.map(r => ({
      skillId: r.skillId,
      value: r.value,
      form: r.form,
      diff: r.diff,
    })),
  };

  // newest first
  SESSIONS.unshift(session);
  return session;
};

// Return all sessions
export const getSessions = (): Session[] => {
  return SESSIONS;
};

// Optional helper for debugging
export const clearSessions = (): void => {
  SESSIONS.length = 0;
};

// ⭐ Exported for HistoryScreen type-safety
export type LoggedSession = Session;
export type LoggedSessionRow = LoggedRow;


// -----------------------------
// 🔧 Parsing helpers
// -----------------------------

export const parseNumericValue = (value: string): number | null => {
  if (!value) return null;
  const match = value.match(/[\d.]+/);
  return match ? Number(match[0]) : null;
};

export const parseForm = (form: string): number | null => {
  const n = parseInt(form, 10);
  if (Number.isNaN(n)) return null;
  return Math.min(Math.max(n, 1), 10);
};

export const parseDifficulty = (diff: string): number | null => {
  const n = parseInt(diff, 10);
  if (Number.isNaN(n)) return null;
  return Math.min(Math.max(n, 1), 10);
};

export const detectValueType = (
  value: string,
): 'hold' | 'reps' | 'unknown' => {
  if (!value) return 'unknown';
  if (value.toLowerCase().includes('s')) return 'hold';
  if (/\d+/.test(value)) return 'reps';
  return 'unknown';
};

// -----------------------------
// ✅ Stats helpers (Dashboard)
// -----------------------------
const startOfToday = (now = new Date()) => {
  const d = new Date(now);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
};

export const getTodaySessions = (now = new Date()): Session[] => {
  const todayStart = startOfToday(now);
  return SESSIONS.filter(s => s.createdAt >= todayStart);
};

export const getTodaySessionForTemplate = (
  templateId: string,
  now = new Date(),
): Session | undefined => {
  const todayStart = startOfToday(now);
  return SESSIONS.find(s => s.templateId === templateId && s.createdAt >= todayStart);
};

export const isTemplateCompletedToday = (
  templateId: string,
  now = new Date(),
): boolean => {
  const s = getTodaySessionForTemplate(templateId, now);
  return s?.status === 'completed';
};

export const isTemplateDraftToday = (
  templateId: string,
  now = new Date(),
): boolean => {
  const s = getTodaySessionForTemplate(templateId, now);
  return s?.status === 'in_progress';
};

const startOfDay = (d: Date) => {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
};

const sameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

const startOfWeekMonday = (d: Date) => {
  const x = startOfDay(d);
  // JS: Sun=0..Sat=6 -> convert so Monday start
  const day = x.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  x.setDate(x.getDate() + diff);
  return x;
};
// src/data/sessionsData.ts

// ...existing types + SESSIONS + createSession ...

/**
 * Get a single session by id.
 */

/**
 * ✅ Update an existing session (overwrite draft instead of creating new).
 * - Keeps createdAt the same.
 * - Reorders list so updated session becomes newest.
 */
// ✅ NEW: get a session by id
export const getSessionById = (id: string): Session | undefined => {
  return SESSIONS.find(s => s.id === id);
};

// ✅ NEW: update an existing session (overwrite draft instead of creating new)
export const updateSession = (args: {
  id: string;
  status?: SessionStatus;
  mainSkillId?: string | null;
  rows?: { skillId: string; value: string; form: string; diff: string }[];
  templateId?: string;
}): Session | null => {
  const idx = SESSIONS.findIndex(s => s.id === args.id);
  if (idx === -1) return null;

  const existing = SESSIONS[idx];

  const next: Session = {
    ...existing,
    status: args.status ?? existing.status,
    mainSkillId:
      args.mainSkillId !== undefined ? args.mainSkillId : existing.mainSkillId,
    templateId:
      args.templateId !== undefined ? args.templateId : existing.templateId,
    rows:
      args.rows !== undefined
        ? args.rows.map(r => ({
            skillId: r.skillId,
            value: r.value,
            form: r.form,
            diff: r.diff,
          }))
        : existing.rows,
  };

  // Replace then keep newest-first by moving to top
  SESSIONS.splice(idx, 1);
  SESSIONS.unshift(next);

  return next;
};

// ... existing code below .. 

export const getCompletedSessions = (): Session[] =>
  SESSIONS.filter(s => s.status === 'completed');

export const getSessionsSince = (sinceMs: number): Session[] =>
  SESSIONS.filter(s => s.createdAt >= sinceMs);

export const getThisWeekStats = (now = new Date()) => {
  const weekStart = startOfWeekMonday(now).getTime();

  const completedThisWeek = getCompletedSessions().filter(
    s => s.createdAt >= weekStart,
  );

  const sessionsCount = completedThisWeek.length;

  const skillSet = new Set<string>();
  completedThisWeek.forEach(s => s.rows.forEach(r => skillSet.add(r.skillId)));
  const skillsHit = skillSet.size;

  return { sessionsCount, skillsHit };
};

export const getTrainingStreakDays = (now = new Date()) => {
  const completed = getCompletedSessions()
    .slice()
    .sort((a, b) => b.createdAt - a.createdAt);

  if (completed.length === 0) return 0;

  // unique completed days
  const days: Date[] = [];
  for (const s of completed) {
    const d = startOfDay(new Date(s.createdAt));
    if (!days.some(x => sameDay(x, d))) days.push(d);
  }

  // streak counts consecutive days ending today OR yesterday (common streak behavior)
  const today = startOfDay(now);
  const yesterday = startOfDay(now);
  yesterday.setDate(yesterday.getDate() - 1);

  let streak = 0;

  // Start streak anchor
  let anchor: Date | null = null;
  if (days.some(d => sameDay(d, today))) anchor = today;
  else if (days.some(d => sameDay(d, yesterday))) anchor = yesterday;
  else return 0;

  // count backwards
  while (anchor) {
    if (days.some(d => sameDay(d, anchor!))) {
      streak += 1;
      const prev = startOfDay(anchor);
      prev.setDate(prev.getDate() - 1);
      anchor = prev;
    } else {
      break;
    }
  }

  return streak;
};
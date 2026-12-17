import { createClient } from '@supabase/supabase-js';
import {
  INITIAL_DEMO_SCORES,
  INITIAL_DOUBTS,
  INITIAL_RESOURCES,
} from '../data/curriculumData.js';

/**
 * DigiShiksha Supabase Client + Offline Demo Fallback
 *
 * To connect your own Supabase project in VS Code:
 * 1. Copy .env.example to .env and set VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY
 * 2. Create a public Storage bucket named: teacher-pdfs
 * 3. Create tables in Supabase SQL Editor:
 *    - resources (id, title, class_level, language, subject, type, attribution, excerpt, content, key_takeaways, pdf_url, quiz, created_at)
 *    - quiz_attempts (id, student_id, student_name, student_class, subject, chapter_title, score, total, created_at)
 *    - doubts (id, student_id, author_name, author_role, class_level, subject, question, details, replies, created_at)
 *    - community_surveys (id, rating, stakeholder_role, school_name, challenges, feedback, created_at)
 */

const supabaseUrl = import.meta.env?.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env?.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

const STORAGE_KEYS = {
  SESSION: 'digishiksha_session_v1',
  USERS: 'digishiksha_demo_users_v1',
  RESOURCES: 'digishiksha_resources_v1',
  SCORES: 'digishiksha_quiz_attempts_v1',
  DOUBTS: 'digishiksha_doubts_v1',
  SURVEYS: 'digishiksha_community_surveys_v1',
};

function readLocal(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeLocal(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in constrained browsers
  }
}

function makeId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

async function hashPassword(password) {
  const bytes = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, '0')
  ).join('');
}

// ---------- AUTH HELPERS ----------

export function getSavedSession() {
  return readLocal(STORAGE_KEYS.SESSION, null);
}

export function saveSessionLocally(profile) {
  if (!profile) {
    window.localStorage.removeItem(STORAGE_KEYS.SESSION);
    return;
  }
  writeLocal(STORAGE_KEYS.SESSION, profile);
}

export function createDemoProfile(role) {
  if (role === 'teacher') {
    const teacherProfile = {
      id: 'demo-teacher-01',
      email: 'lakshmi.teacher@karnataka.edu.in',
      role: 'teacher',
      name: 'Smt. Lakshmi Narayan',
      subject: 'Science',
      schoolName: 'Govt. High School, Mysuru',
      isDemo: true,
    };
    saveSessionLocally(teacherProfile);
    return teacherProfile;
  }

  const studentProfile = {
    id: 'demo-student-01',
    email: 'arjun.student@karnataka.edu.in',
    role: 'student',
    name: 'Arjun Gowda',
    classLevel: 10,
    schoolName: 'Govt. High School, Mysuru',
    isDemo: true,
  };
  saveSessionLocally(studentProfile);
  return studentProfile;
}

export async function signUpUser({
  email,
  password,
  role,
  name,
  classLevel,
  subject,
  schoolName,
}) {
  const cleanEmail = email.trim().toLowerCase();
  const profileData = {
    role,
    name: name.trim(),
    schoolName: schoolName.trim(),
    ...(role === 'student'
      ? { classLevel: Number(classLevel) }
      : { subject }),
  };

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.auth.signUp({
      email: cleanEmail,
      password,
      options: { data: profileData },
    });
    if (error) {
      return { user: null, error: error.message };
    }
    const user = {
      id: data.user?.id || makeId('user'),
      email: cleanEmail,
      ...profileData,
      isDemo: false,
    };
    saveSessionLocally(user);
    return { user, error: null };
  }

  // Demo / localStorage fallback
  const users = readLocal(STORAGE_KEYS.USERS, []);
  if (users.some((u) => u.email === cleanEmail)) {
    return { user: null, error: 'An account with this email already exists. Please sign in.' };
  }
  const passwordHash = await hashPassword(password);
  const newUser = {
    id: makeId(role),
    email: cleanEmail,
    passwordHash,
    ...profileData,
    isDemo: true,
  };
  writeLocal(STORAGE_KEYS.USERS, [...users, newUser]);
  const { passwordHash: _hidden, password: _legacyPassword, ...publicUser } = newUser;
  saveSessionLocally(publicUser);
  return { user: publicUser, error: null };
}

export async function signInUser({ email, password }) {
  const cleanEmail = email.trim().toLowerCase();

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: cleanEmail,
      password,
    });
    if (error) {
      return { user: null, error: error.message };
    }
    const meta = data.user?.user_metadata || {};
    const user = {
      id: data.user.id,
      email: data.user.email,
      role: meta.role || 'student',
      name: meta.name || cleanEmail.split('@')[0],
      classLevel: meta.classLevel || 10,
      subject: meta.subject || 'Science',
      schoolName: meta.schoolName || 'Karnataka Government School',
      isDemo: false,
    };
    saveSessionLocally(user);
    return { user, error: null };
  }

  // Demo / localStorage fallback
  const users = readLocal(STORAGE_KEYS.USERS, []);
  const passwordHash = await hashPassword(password);
  const found = users.find(
    (u) =>
      u.email === cleanEmail &&
      (u.passwordHash === passwordHash || u.password === password)
  );
  if (!found) {
    return {
      user: null,
      error: 'Account not found or incorrect password. Try Sign Up or use a 1-click Demo button below.',
    };
  }
  if (!found.passwordHash) {
    const migratedUsers = users.map((u) =>
      u.id === found.id ? { ...u, passwordHash, password: undefined } : u
    );
    writeLocal(STORAGE_KEYS.USERS, migratedUsers);
  }
  const { passwordHash: _hidden, password: _legacyPassword, ...publicUser } = found;
  saveSessionLocally(publicUser);
  return { user: publicUser, error: null };
}

export async function signOutUser() {
  if (isSupabaseConfigured && supabase) {
    await supabase.auth.signOut().catch(() => {});
  }
  saveSessionLocally(null);
}

// ---------- RESOURCES & TEACHER PDF STORAGE ----------

export async function fetchResources() {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('resources')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && Array.isArray(data) && data.length > 0) {
      const remoteResources = data.map((row) => ({
        id: row.id,
        title: row.title,
        classLevel: row.class_level,
        language: row.language,
        subject: row.subject,
        type: row.type,
        attribution: row.attribution,
        excerpt: row.excerpt,
        content: row.content || [],
        keyTakeaways: row.key_takeaways || [],
        pdfUrl: row.pdf_url || null,
        pdfFileName: row.pdf_file_name || null,
        pdfStoragePath: row.pdf_storage_path || null,
        uploadedById: row.uploaded_by_id || null,
        quiz: row.quiz || [],
      }));
      return [...remoteResources, ...INITIAL_RESOURCES];
    }
  }

  const savedUploads = readLocal(STORAGE_KEYS.RESOURCES, []);
  return [...savedUploads, ...INITIAL_RESOURCES];
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Could not read PDF file.'));
    reader.readAsDataURL(file);
  });
}

export async function uploadTeacherResource(payload, teacherProfile) {
  let pdfUrl = null;
  let pdfFileName = null;
  let pdfStoragePath = null;

  if (payload.pdfFile) {
    pdfFileName = payload.pdfFile.name;
    if (isSupabaseConfigured && supabase) {
      const safeName = `${Date.now()}-${payload.pdfFile.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
      const { error: uploadErr } = await supabase.storage
        .from('teacher-pdfs')
        .upload(safeName, payload.pdfFile, { contentType: 'application/pdf' });

      if (!uploadErr) {
        pdfStoragePath = safeName;
        const { data: pubData } = supabase.storage
          .from('teacher-pdfs')
          .getPublicUrl(safeName);
        pdfUrl = pubData?.publicUrl || null;
      }
    }

    // Fallback to client data URL (for small PDFs) or object URL in Demo Mode
    if (!pdfUrl) {
      if (payload.pdfFile.size <= 2 * 1024 * 1024) {
        pdfUrl = await readFileAsDataUrl(payload.pdfFile);
      } else {
        pdfUrl = URL.createObjectURL(payload.pdfFile);
      }
    }
  }

  const paragraphs = (payload.summaryText || '')
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);

  const newResource = {
    id: makeId('res'),
    title: payload.title.trim(),
    classLevel: Number(payload.classLevel),
    language: payload.language,
    subject: payload.subject,
    type: payload.type || (pdfUrl ? 'Teacher PDF Notes' : 'Study Material'),
    attribution: `${teacherProfile.name}, ${teacherProfile.schoolName || 'Karnataka Govt. School'}`,
    uploadedById: teacherProfile?.id || null,
    excerpt:
      paragraphs[0] ||
      `Uploaded teacher PDF resource (${pdfFileName}) for Class ${payload.classLevel} ${payload.subject}.`,
    content: paragraphs,
    keyTakeaways: payload.keyTakeaways || [],
    pdfUrl,
    pdfFileName,
    pdfStoragePath,
    quiz: payload.quiz || [],
    createdAt: new Date().toISOString(),
  };

  if (isSupabaseConfigured && supabase) {
    const { data } = await supabase
      .from('resources')
      .insert({
        title: newResource.title,
        class_level: newResource.classLevel,
        language: newResource.language,
        subject: newResource.subject,
        type: newResource.type,
        attribution: newResource.attribution,
        uploaded_by_id: newResource.uploadedById,
        excerpt: newResource.excerpt,
        content: newResource.content,
        key_takeaways: newResource.keyTakeaways,
        pdf_url: newResource.pdfUrl,
        pdf_file_name: newResource.pdfFileName,
        pdf_storage_path: newResource.pdfStoragePath,
        quiz: newResource.quiz,
      })
      .select('id')
      .single();

    if (data?.id) {
      newResource.id = data.id;
    }
  }

  const existing = readLocal(STORAGE_KEYS.RESOURCES, []);
  writeLocal(STORAGE_KEYS.RESOURCES, [newResource, ...existing]);
  return newResource;
}

export async function deleteTeacherResource(resource) {
  if (!resource?.id) return { success: false };

  if (isSupabaseConfigured && supabase) {
    if (resource.pdfStoragePath) {
      await supabase.storage
        .from('teacher-pdfs')
        .remove([resource.pdfStoragePath])
        .catch(() => {});
    }
    await supabase.from('resources').delete().eq('id', resource.id);
  }

  const existing = readLocal(STORAGE_KEYS.RESOURCES, []);
  const filtered = existing.filter((item) => item.id !== resource.id);
  writeLocal(STORAGE_KEYS.RESOURCES, filtered);
  return { success: true };
}

// ---------- QUIZ ATTEMPTS ----------

export async function fetchQuizAttempts() {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('quiz_attempts')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && Array.isArray(data)) {
      return data;
    }
  }

  const saved = readLocal(STORAGE_KEYS.SCORES, null);
  if (!saved) {
    writeLocal(STORAGE_KEYS.SCORES, INITIAL_DEMO_SCORES);
    return INITIAL_DEMO_SCORES;
  }
  return saved;
}

export async function saveQuizAttempt(attempt) {
  const record = {
    id: makeId('attempt'),
    student_id: attempt.student_id,
    student_name: attempt.student_name,
    student_class: Number(attempt.student_class),
    subject: attempt.subject,
    chapter_title: attempt.chapter_title,
    score: Number(attempt.score),
    total: Number(attempt.total),
    created_at: new Date().toISOString(),
  };

  if (isSupabaseConfigured && supabase) {
    await supabase.from('quiz_attempts').insert({
      student_id: record.student_id,
      student_name: record.student_name,
      student_class: record.student_class,
      subject: record.subject,
      chapter_title: record.chapter_title,
      score: record.score,
      total: record.total,
      created_at: record.created_at,
    });
  }

  const current = readLocal(STORAGE_KEYS.SCORES, INITIAL_DEMO_SCORES);
  const updated = [record, ...current];
  writeLocal(STORAGE_KEYS.SCORES, updated);
  return record;
}

// ---------- DOUBT FORUM ----------

export async function fetchDoubts() {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('doubts')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && Array.isArray(data)) {
      return data;
    }
  }

  const saved = readLocal(STORAGE_KEYS.DOUBTS, null);
  if (!saved) {
    writeLocal(STORAGE_KEYS.DOUBTS, INITIAL_DOUBTS);
    return INITIAL_DOUBTS;
  }
  return saved;
}

export async function createDoubt({ user, classLevel, subject, question, details }) {
  const record = {
    id: makeId('doubt'),
    student_id: user.id,
    author_name: user.name,
    author_role: user.role,
    class_level: Number(classLevel),
    subject,
    question: question.trim(),
    details: (details || '').trim(),
    created_at: new Date().toISOString(),
    replies: [],
  };

  if (isSupabaseConfigured && supabase) {
    await supabase.from('doubts').insert(record);
  }

  const current = readLocal(STORAGE_KEYS.DOUBTS, INITIAL_DOUBTS);
  const updated = [record, ...current];
  writeLocal(STORAGE_KEYS.DOUBTS, updated);
  return record;
}

export async function addDoubtReply(doubtId, { user, body }) {
  const newReply = {
    id: makeId('reply'),
    author_name: user.name,
    author_role: user.role,
    teacher_subject: user.role === 'teacher' ? user.subject : null,
    body: body.trim(),
    created_at: new Date().toISOString(),
  };

  const current = readLocal(STORAGE_KEYS.DOUBTS, INITIAL_DOUBTS);
  const updated = current.map((doubt) =>
    doubt.id === doubtId
      ? { ...doubt, replies: [...(doubt.replies || []), newReply] }
      : doubt
  );
  writeLocal(STORAGE_KEYS.DOUBTS, updated);

  if (isSupabaseConfigured && supabase) {
    const target = updated.find((d) => d.id === doubtId);
    if (target) {
      await supabase
        .from('doubts')
        .update({ replies: target.replies })
        .eq('id', doubtId);
    }
  }

  return newReply;
}

// ---------- GENUINE COMMUNITY SURVEY (STARTS EMPTY - ZERO FAKE REVIEWS) ----------

export async function fetchSurveyResponses() {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('community_surveys')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && Array.isArray(data)) {
      return data;
    }
  }

  // Strictly empty by default — never seed fake community reviews
  return readLocal(STORAGE_KEYS.SURVEYS, []);
}

export async function submitSurveyResponse({
  rating,
  stakeholderRole,
  schoolName,
  challenges,
  feedback,
  submittedBy,
}) {
  const record = {
    id: makeId('survey'),
    rating: Number(rating),
    stakeholder_role: stakeholderRole,
    school_name: (schoolName || '').trim(),
    submitted_by: (submittedBy || '').trim(),
    challenges: Array.isArray(challenges) ? challenges : [],
    feedback: (feedback || '').trim(),
    created_at: new Date().toISOString(),
  };

  if (isSupabaseConfigured && supabase) {
    await supabase.from('community_surveys').insert(record);
  }

  const current = readLocal(STORAGE_KEYS.SURVEYS, []);
  const updated = [record, ...current];
  writeLocal(STORAGE_KEYS.SURVEYS, updated);
  return record;
}

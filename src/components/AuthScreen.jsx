import { useState } from 'react';
import { BookOpen, GraduationCap, UserCheck, ArrowRight } from 'lucide-react';
import { CLASSES, SUBJECTS } from '../data/curriculumData.js';
import {
  createDemoProfile,
  signInUser,
  signUpUser,
} from '../lib/supabaseClient.js';

export default function AuthScreen({ onAuthenticated }) {
  const [role, setRole] = useState('student');
  const [mode, setMode] = useState('signin'); // 'signin' | 'signup'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [classLevel, setClassLevel] = useState('10');
  const [subject, setSubject] = useState('Science');
  const [schoolName, setSchoolName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please enter both your email address and password.');
      return;
    }

    if (mode === 'signup') {
      if (!name.trim()) {
        setError('Please enter your full name.');
        return;
      }
      if (!schoolName.trim()) {
        setError('Please enter your government school name.');
        return;
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters long.');
        return;
      }
    }

    setLoading(true);
    try {
      const result =
        mode === 'signup'
          ? await signUpUser({
              email,
              password,
              role,
              name,
              classLevel,
              subject,
              schoolName,
            })
          : await signInUser({ email, password });

      if (result.error) {
        setError(result.error);
      } else if (result.user) {
        onAuthenticated(result.user);
      }
    } finally {
      setLoading(false);
    }
  }

  function handleDemoLogin(demoRole) {
    const profile = createDemoProfile(demoRole);
    onAuthenticated(profile);
  }

  return (
    <div className="min-h-screen bg-[#FFFBF5] text-stone-900 flex flex-col">
      <header className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 shrink-0">
          <span className="w-9 h-9 rounded-lg bg-[#EA580C] text-white flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5" aria-hidden="true" />
          </span>
          <span className="font-display text-xl font-bold tracking-tight text-stone-900 whitespace-nowrap">
            DigiShiksha
          </span>
        </div>
        <span className="text-xs sm:text-sm text-stone-600 whitespace-nowrap">
          Karnataka DSERT / KSEAB · Classes 1–10
        </span>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left editorial intro */}
        <section className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            <p className="text-sm font-semibold text-[#EA580C]">
              Karnataka Government Schools Digital Library
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-stone-900 leading-[1.15] [text-wrap:balance] border-[#3b2a1f]">
              Curriculum notes, quizzes, and teacher support for every classroom.
            </h1>
            <p className="text-base text-stone-600 leading-relaxed max-w-xl">
              Access DSERT and KSEAB chapter summaries, teacher-uploaded PDF notes, practice
              quizzes, and verified doubt answers across English, Kannada, and Hindi — built for
              fast loading on school computers and basic smartphones.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-stone-200 max-w-lg">
            <div>
              <p className="font-display text-2xl font-bold text-stone-900 tabular-nums">1–10</p>
              <p className="text-xs text-stone-600 mt-0.5">Classes covered</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-stone-900 tabular-nums">3</p>
              <p className="text-xs text-stone-600 mt-0.5">Medium languages</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-stone-900 tabular-nums">6</p>
              <p className="text-xs text-stone-600 mt-0.5">Core subjects</p>
            </div>
          </div>

          {/* 1-click Live Demonstration buttons */}
          <div className="pt-2 space-y-2.5 max-w-lg">
            <p className="text-sm font-medium text-stone-700">
              Instant 1-click preview for classroom demonstrations
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => handleDemoLogin('student')}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-[#EA580C] text-white font-semibold text-sm hover:bg-[#C2410C] transition-colors cursor-pointer whitespace-nowrap"
              >
                <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Demo Student</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleDemoLogin('teacher')}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-white text-stone-900 border border-stone-300 font-semibold text-sm hover:bg-amber-50 hover:border-[#F59E0B] transition-colors cursor-pointer whitespace-nowrap"
              >
                <UserCheck className="w-4 h-4 text-[#EA580C] shrink-0" aria-hidden="true" />
                <span>Demo Teacher</span>
              </button>
            </div>
          </div>
        </section>

        {/* Right authentication card */}
        <section className="lg:col-span-6 w-full max-w-md lg:max-w-none lg:ml-auto">
          <div className="bg-white border border-stone-200 rounded-xl p-6 sm:p-7 shadow-sm">
            {/* Role selector tabs */}
            <div
              role="tablist"
              aria-label="Account role"
              className="grid grid-cols-2 gap-1 p-1 bg-stone-100 rounded-lg mb-5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={role === 'student'}
                onClick={() => {
                  setRole('student');
                  setError('');
                }}
                className={`py-2 px-3 rounded-md text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  role === 'student'
                    ? 'bg-white text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Student
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={role === 'teacher'}
                onClick={() => {
                  setRole('teacher');
                  setError('');
                }}
                className={`py-2 px-3 rounded-md text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  role === 'teacher'
                    ? 'bg-white text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Teacher
              </button>
            </div>

            <div className="flex items-baseline justify-between gap-4 mb-5">
              <h2 className="font-display text-xl font-bold text-stone-900">
                {mode === 'signin'
                  ? `Sign in as ${role === 'student' ? 'Student' : 'Teacher'}`
                  : `Register as ${role === 'student' ? 'Student' : 'Teacher'}`}
              </h2>
              <button
                type="button"
                onClick={() => {
                  setMode(mode === 'signin' ? 'signup' : 'signin');
                  setError('');
                }}
                className="text-sm font-semibold text-[#EA580C] hover:text-[#C2410C] underline-offset-4 hover:underline cursor-pointer whitespace-nowrap"
              >
                {mode === 'signin' ? 'Create account' : 'Sign in instead'}
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {mode === 'signup' && (
                <>
                  <div>
                    <label
                      htmlFor="auth-name"
                      className="block text-sm font-medium text-stone-700 mb-1"
                    >
                      Full Name
                    </label>
                    <input
                      id="auth-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={role === 'student' ? 'e.g., Arjun Gowda' : 'e.g., Smt. Manjula Devi'}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 bg-white text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30 focus:border-[#EA580C]"
                    />
                  </div>

                  {role === 'student' ? (
                    <div>
                      <label
                        htmlFor="auth-class"
                        className="block text-sm font-medium text-stone-700 mb-1"
                      >
                        Class (1 to 10)
                      </label>
                      <select
                        id="auth-class"
                        value={classLevel}
                        onChange={(e) => setClassLevel(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 bg-white text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30 focus:border-[#EA580C]"
                      >
                        {CLASSES.map((c) => (
                          <option key={c} value={c}>
                            Class {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : (
                    <div>
                      <label
                        htmlFor="auth-subject"
                        className="block text-sm font-medium text-stone-700 mb-1"
                      >
                        Primary Subject
                      </label>
                      <select
                        id="auth-subject"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 bg-white text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30 focus:border-[#EA580C]"
                      >
                        {SUBJECTS.map((subj) => (
                          <option key={subj} value={subj}>
                            {subj}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="auth-school"
                      className="block text-sm font-medium text-stone-700 mb-1"
                    >
                      School Name
                    </label>
                    <input
                      id="auth-school"
                      type="text"
                      value={schoolName}
                      onChange={(e) => setSchoolName(e.target.value)}
                      placeholder="e.g., Govt. High School, Mandya"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 bg-white text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30 focus:border-[#EA580C]"
                    />
                  </div>
                </>
              )}

              <div>
                <label
                  htmlFor="auth-email"
                  className="block text-sm font-medium text-stone-700 mb-1"
                >
                  Email Address
                </label>
                <input
                  id="auth-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@school.edu.in"
                  autoComplete="email"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 bg-white text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30 focus:border-[#EA580C]"
                />
              </div>

              <div>
                <label
                  htmlFor="auth-password"
                  className="block text-sm font-medium text-stone-700 mb-1"
                >
                  Password
                </label>
                <input
                  id="auth-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password (min. 6 characters)"
                  autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 bg-white text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30 focus:border-[#EA580C]"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 px-4 min-h-[44px] rounded-lg bg-stone-900 text-white font-semibold text-sm hover:bg-stone-800 disabled:opacity-60 transition-colors cursor-pointer"
              >
                {loading
                  ? 'Please wait...'
                  : mode === 'signin'
                  ? 'Sign In'
                  : 'Create Account'}
              </button>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}

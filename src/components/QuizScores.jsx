import { useState, useMemo } from 'react';
import { BookOpen, Search } from 'lucide-react';
import { CLASSES, SUBJECTS } from '../data/curriculumData.js';
import {
  filterTeacherScores,
  summarizeStudentScores,
} from '../lib/digishikshaLogic.js';

function formatDate(isoString) {
  if (!isoString) return '—';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function QuizScores({ user, attempts, onGoToLibrary }) {
  const [classFilter, setClassFilter] = useState('all');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [studentQuery, setStudentQuery] = useState('');

  const isTeacher = user?.role === 'teacher';

  const visibleAttempts = useMemo(() => {
    if (!isTeacher) {
      return (attempts || []).filter((a) => a.student_id === user?.id);
    }
    return filterTeacherScores(attempts, {
      classLevel: classFilter,
      subject: subjectFilter,
      studentQuery,
    });
  }, [attempts, isTeacher, user?.id, classFilter, subjectFilter, studentQuery]);

  const summary = useMemo(
    () => summarizeStudentScores(visibleAttempts),
    [visibleAttempts]
  );

  const uniqueStudentCount = useMemo(() => {
    const ids = new Set(visibleAttempts.map((a) => a.student_id));
    return ids.size;
  }, [visibleAttempts]);

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-stone-900">
            {isTeacher ? 'Student Quiz Performance' : 'My Quiz Scores'}
          </h1>
          <p className="text-sm text-stone-600 mt-1">
            {isTeacher
              ? 'Monitor chapter quiz participation and scores across Classes 1–10.'
              : 'Track your completed chapter quizzes and practice progress over time.'}
          </p>
        </div>

        {!isTeacher && (
          <button
            type="button"
            onClick={onGoToLibrary}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-[#EA580C] text-white text-sm font-semibold hover:bg-[#C2410C] transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>Practice More Quizzes</span>
          </button>
        )}
      </div>

      {/* Summary metrics strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-stone-200 rounded-xl p-5">
          <p className="text-xs font-medium text-stone-500">
            {isTeacher ? 'Filtered Quiz Attempts' : 'Quizzes Taken'}
          </p>
          <p className="font-display text-3xl font-bold text-stone-900 mt-1 tabular-nums">
            {summary.totalQuizzes}
          </p>
        </div>

        <div className="bg-white border border-stone-200 rounded-xl p-5">
          <p className="text-xs font-medium text-stone-500">
            {isTeacher ? 'Class Average Score' : 'Average Percentage'}
          </p>
          <p className="font-display text-3xl font-bold text-[#EA580C] mt-1 tabular-nums">
            {summary.totalQuizzes > 0 ? `${summary.averagePercentage}%` : '—'}
          </p>
        </div>

        <div className="bg-white border border-stone-200 rounded-xl p-5">
          <p className="text-xs font-medium text-stone-500">
            {isTeacher ? 'Students Participated' : 'Best Score'}
          </p>
          <p className="font-display text-3xl font-bold text-stone-900 mt-1 tabular-nums">
            {isTeacher
              ? uniqueStudentCount
              : summary.totalQuizzes > 0
              ? `${summary.bestPercentage}%`
              : '—'}
          </p>
        </div>
      </div>

      {/* Teacher filters */}
      {isTeacher && (
        <div className="bg-white border border-stone-200 rounded-xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label
              htmlFor="scores-search"
              className="block text-xs font-medium text-stone-600 mb-1"
            >
              Search Student or Chapter
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="scores-search"
                type="search"
                value={studentQuery}
                onChange={(e) => setStudentQuery(e.target.value)}
                placeholder="Student name or chapter..."
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-stone-300 text-sm text-stone-900 bg-white focus:outline-none focus:border-[#EA580C]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="scores-class"
              className="block text-xs font-medium text-stone-600 mb-1"
            >
              Filter by Class
            </label>
            <select
              id="scores-class"
              value={classFilter}
              onChange={(e) => setClassFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm text-stone-900 bg-white focus:outline-none focus:border-[#EA580C]"
            >
              <option value="all">All Classes (1–10)</option>
              {CLASSES.map((c) => (
                <option key={c} value={c}>
                  Class {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="scores-subject"
              className="block text-xs font-medium text-stone-600 mb-1"
            >
              Filter by Subject
            </label>
            <select
              id="scores-subject"
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm text-stone-900 bg-white focus:outline-none focus:border-[#EA580C]"
            >
              <option value="all">All Subjects</option>
              {SUBJECTS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Scores table or honest empty state */}
      {visibleAttempts.length === 0 ? (
        <div className="bg-white border border-stone-200 rounded-xl p-8 text-center space-y-3">
          <h2 className="font-display text-lg font-bold text-stone-900">
            {isTeacher ? 'No matching student quiz attempts' : 'You have not taken any quizzes yet'}
          </h2>
          <p className="text-sm text-stone-600 max-w-md mx-auto">
            {isTeacher
              ? 'Try clearing the Class or Subject filters above, or check back after students complete chapter quizzes.'
              : 'Open any chapter in the Digital Library and click “Take Quiz” to check your understanding and record your first score.'}
          </p>
          {!isTeacher && (
            <button
              type="button"
              onClick={onGoToLibrary}
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-[#EA580C] text-white text-sm font-semibold hover:bg-[#C2410C] transition-colors cursor-pointer"
            >
              Browse Digital Library
            </button>
          )}
        </div>
      ) : (
        <div className="bg-white border border-stone-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-stone-200 bg-[#FFFBF5] text-xs font-semibold text-stone-600">
                  {isTeacher && <th className="py-3 px-4">Student</th>}
                  <th className="py-3 px-4">Chapter</th>
                  <th className="py-3 px-4">Class</th>
                  <th className="py-3 px-4">Subject</th>
                  <th className="py-3 px-4 text-right">Score</th>
                  <th className="py-3 px-4 text-right">Percentage</th>
                  <th className="py-3 px-4 text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-sm">
                {visibleAttempts.map((item) => {
                  const pct =
                    item.total > 0
                      ? Math.round((item.score / item.total) * 100)
                      : 0;
                  return (
                    <tr key={item.id} className="hover:bg-amber-50/30 transition-colors">
                      {isTeacher && (
                        <td className="py-3.5 px-4 font-semibold text-stone-900 whitespace-nowrap">
                          {item.student_name}
                        </td>
                      )}
                      <td className="py-3.5 px-4 text-stone-800 max-w-xs">
                        <span className="line-clamp-2">{item.chapter_title}</span>
                      </td>
                      <td className="py-3.5 px-4 text-stone-600 whitespace-nowrap tabular-nums">
                        Class {item.student_class}
                      </td>
                      <td className="py-3.5 px-4 text-stone-600 whitespace-nowrap">
                        {item.subject}
                      </td>
                      <td className="py-3.5 px-4 text-right font-semibold text-stone-900 tabular-nums whitespace-nowrap">
                        {item.score} / {item.total}
                      </td>
                      <td
                        className={`py-3.5 px-4 text-right font-semibold tabular-nums whitespace-nowrap ${
                          pct >= 80
                            ? 'text-emerald-700'
                            : pct >= 60
                            ? 'text-amber-700'
                            : 'text-red-700'
                        }`}
                      >
                        {pct}%
                      </td>
                      <td className="py-3.5 px-4 text-right text-stone-500 text-xs whitespace-nowrap tabular-nums">
                        {formatDate(item.created_at)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}

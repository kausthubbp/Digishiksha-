import { useState, useMemo } from 'react';
import { CheckCircle2, MessageSquare, Send } from 'lucide-react';
import { CLASSES, SUBJECTS } from '../data/curriculumData.js';
import { addDoubtReply, createDoubt } from '../lib/supabaseClient.js';

export default function DoubtForum({ user, doubts, onDoubtsChanged }) {
  const [classFilter, setClassFilter] = useState('all');
  const [subjectFilter, setSubjectFilter] = useState('all');

  // New doubt form
  const [question, setQuestion] = useState('');
  const [details, setDetails] = useState('');
  const [classLevel, setClassLevel] = useState(String(user?.classLevel || 10));
  const [subject, setSubject] = useState(user?.subject || 'Science');
  const [formError, setFormError] = useState('');
  const [posting, setPosting] = useState(false);

  // Per-doubt reply drafts
  const [replyDrafts, setReplyDrafts] = useState({});
  const [replySubmittingId, setReplySubmittingId] = useState(null);

  const filteredDoubts = useMemo(() => {
    return (doubts || []).filter((item) => {
      if (classFilter !== 'all' && Number(item.class_level) !== Number(classFilter)) {
        return false;
      }
      if (subjectFilter !== 'all' && item.subject !== subjectFilter) {
        return false;
      }
      return true;
    });
  }, [doubts, classFilter, subjectFilter]);

  async function handlePostDoubt(e) {
    e.preventDefault();
    setFormError('');

    if (!question.trim()) {
      setFormError('Please enter your question before posting.');
      return;
    }

    setPosting(true);
    try {
      const created = await createDoubt({
        user,
        classLevel,
        subject,
        question,
        details,
      });
      onDoubtsChanged([created, ...(doubts || [])]);
      setQuestion('');
      setDetails('');
    } finally {
      setPosting(false);
    }
  }

  async function handlePostReply(e, doubtId) {
    e.preventDefault();
    const text = (replyDrafts[doubtId] || '').trim();
    if (!text) return;

    setReplySubmittingId(doubtId);
    try {
      const newReply = await addDoubtReply(doubtId, { user, body: text });
      const updated = (doubts || []).map((d) =>
        d.id === doubtId
          ? { ...d, replies: [...(d.replies || []), newReply] }
          : d
      );
      onDoubtsChanged(updated);
      setReplyDrafts((prev) => ({ ...prev, [doubtId]: '' }));
    } finally {
      setReplySubmittingId(null);
    }
  }

  return (
    <section className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-stone-900">
          Subject Doubt Forum
        </h1>
        <p className="text-sm text-stone-600 mt-1">
          Students can ask chapter doubts in any subject; government school teachers provide verified explanations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Post a Doubt form */}
        <form
          onSubmit={handlePostDoubt}
          className="lg:col-span-4 bg-white border border-stone-200 rounded-xl p-5 space-y-4"
        >
          <h2 className="font-display text-lg font-bold text-stone-900">
            Ask a Subject Doubt
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="doubt-class"
                className="block text-xs font-medium text-stone-700 mb-1"
              >
                Class
              </label>
              <select
                id="doubt-class"
                value={classLevel}
                onChange={(e) => setClassLevel(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm text-stone-900 focus:outline-none focus:border-[#EA580C]"
              >
                {CLASSES.map((c) => (
                  <option key={c} value={c}>
                    Class {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="doubt-subject"
                className="block text-xs font-medium text-stone-700 mb-1"
              >
                Subject
              </label>
              <select
                id="doubt-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm text-stone-900 focus:outline-none focus:border-[#EA580C]"
              >
                {SUBJECTS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="doubt-question"
              className="block text-xs font-medium text-stone-700 mb-1"
            >
              Your Question
            </label>
            <input
              id="doubt-question"
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="e.g., How do we balance a chemical equation?"
              className="w-full px-3 py-2.5 rounded-lg border border-stone-300 text-sm text-stone-900 focus:outline-none focus:border-[#EA580C]"
            />
          </div>

          <div>
            <label
              htmlFor="doubt-details"
              className="block text-xs font-medium text-stone-700 mb-1"
            >
              Extra Context (Optional)
            </label>
            <textarea
              id="doubt-details"
              rows={3}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Mention chapter name or which step felt confusing..."
              className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm text-stone-900 focus:outline-none focus:border-[#EA580C]"
            />
          </div>

          {formError && (
            <p role="alert" className="text-xs text-red-700 font-medium">
              {formError}
            </p>
          )}

          <button
            type="submit"
            disabled={posting}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg bg-[#EA580C] text-white text-sm font-semibold hover:bg-[#C2410C] disabled:opacity-60 transition-colors cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
            <span>{posting ? 'Posting...' : 'Post Doubt'}</span>
          </button>
        </form>

        {/* Doubts feed */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white border border-stone-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm font-semibold text-stone-800 tabular-nums">
              {filteredDoubts.length} {filteredDoubts.length === 1 ? 'Question' : 'Questions'}
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              <select
                aria-label="Filter doubts by class"
                value={classFilter}
                onChange={(e) => setClassFilter(e.target.value)}
                className="px-3 py-1.5 rounded-lg border border-stone-300 bg-white text-sm text-stone-800"
              >
                <option value="all">All Classes</option>
                {CLASSES.map((c) => (
                  <option key={c} value={c}>
                    Class {c}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter doubts by subject"
                value={subjectFilter}
                onChange={(e) => setSubjectFilter(e.target.value)}
                className="px-3 py-1.5 rounded-lg border border-stone-300 bg-white text-sm text-stone-800"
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

          {filteredDoubts.length === 0 ? (
            <div className="bg-white border border-stone-200 rounded-xl p-8 text-center">
              <p className="text-sm text-stone-600">
                No doubts match these filters yet. Ask the first question on the left.
              </p>
            </div>
          ) : (
            filteredDoubts.map((doubt) => (
              <article
                key={doubt.id}
                className="bg-white border border-stone-200 rounded-xl p-5 space-y-4"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-x-2 text-xs text-stone-600">
                    <span className="font-semibold text-[#EA580C]">
                      Class {doubt.class_level}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{doubt.subject}</span>
                    <span aria-hidden="true">·</span>
                    <span>Asked by {doubt.author_name}</span>
                  </div>
                  <h3 className="font-display text-base sm:text-lg font-bold text-stone-900">
                    {doubt.question}
                  </h3>
                  {doubt.details && (
                    <p className="text-sm text-stone-600 leading-relaxed">
                      {doubt.details}
                    </p>
                  )}
                </div>

                {/* Replies list */}
                {Array.isArray(doubt.replies) && doubt.replies.length > 0 && (
                  <div className="space-y-3 pt-3 border-t border-stone-100">
                    {doubt.replies.map((reply) => {
                      const isVerifiedTeacher = reply.author_role === 'teacher';
                      return (
                        <div
                          key={reply.id}
                          className={`p-3.5 rounded-lg border text-sm space-y-1.5 ${
                            isVerifiedTeacher
                              ? 'bg-emerald-50/60 border-emerald-200'
                              : 'bg-stone-50 border-stone-200'
                          }`}
                        >
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                            <span className="font-semibold text-stone-900">
                              {reply.author_name}
                            </span>
                            {isVerifiedTeacher ? (
                              <span className="inline-flex items-center gap-1 font-semibold text-emerald-800">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>
                                  Verified Teacher Reply
                                  {reply.teacher_subject ? ` · ${reply.teacher_subject}` : ''}
                                </span>
                              </span>
                            ) : (
                              <span className="text-stone-500">Student follow-up</span>
                            )}
                          </div>
                          <p className="text-stone-800 leading-relaxed">{reply.body}</p>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Reply box */}
                <form
                  onSubmit={(e) => handlePostReply(e, doubt.id)}
                  className="pt-2 flex flex-col sm:flex-row gap-2.5"
                >
                  <input
                    type="text"
                    aria-label={`Reply to ${doubt.question}`}
                    value={replyDrafts[doubt.id] || ''}
                    onChange={(e) =>
                      setReplyDrafts((prev) => ({
                        ...prev,
                        [doubt.id]: e.target.value,
                      }))
                    }
                    placeholder={
                      user?.role === 'teacher'
                        ? 'Write a verified teacher explanation...'
                        : 'Add a helpful note or follow-up...'
                    }
                    className="flex-1 px-3.5 py-2 rounded-lg border border-stone-300 text-sm text-stone-900 focus:outline-none focus:border-[#EA580C]"
                  />
                  <button
                    type="submit"
                    disabled={
                      replySubmittingId === doubt.id ||
                      !(replyDrafts[doubt.id] || '').trim()
                    }
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[40px] rounded-lg bg-stone-900 text-white text-sm font-semibold hover:bg-stone-800 disabled:opacity-40 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {user?.role === 'teacher' ? 'Post Verified Reply' : 'Post Reply'}
                    </span>
                  </button>
                </form>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

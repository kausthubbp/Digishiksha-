import { useState, useEffect } from 'react';
import { X, Upload, Plus, Trash2, FileText } from 'lucide-react';
import {
  CLASSES,
  CONTENT_TYPES,
  LANGUAGES,
  SUBJECTS,
} from '../data/curriculumData.js';
import { validateUploadForm } from '../lib/digishikshaLogic.js';
import { uploadTeacherResource } from '../lib/supabaseClient.js';

function createEmptyQuestion() {
  return {
    question: '',
    options: ['', '', '', ''],
    correctIndex: 0,
    explanation: '',
  };
}

export default function UploadModal({ isOpen, user, onClose, onUploaded }) {
  const [title, setTitle] = useState('');
  const [classLevel, setClassLevel] = useState('10');
  const [subject, setSubject] = useState(user?.subject || 'Science');
  const [language, setLanguage] = useState('English');
  const [type, setType] = useState('Teacher PDF Notes');
  const [summaryText, setSummaryText] = useState('');
  const [pdfFile, setPdfFile] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  function handleAddQuestion() {
    setQuestions((prev) => [...prev, createEmptyQuestion()]);
  }

  function handleRemoveQuestion(idx) {
    setQuestions((prev) => prev.filter((_, i) => i !== idx));
  }

  function updateQuestion(idx, field, value) {
    setQuestions((prev) =>
      prev.map((q, i) => (i === idx ? { ...q, [field]: value } : q))
    );
  }

  function updateOption(qIdx, optIdx, value) {
    setQuestions((prev) =>
      prev.map((q, i) => {
        if (i !== qIdx) return q;
        const nextOptions = [...q.options];
        nextOptions[optIdx] = value;
        return { ...q, options: nextOptions };
      })
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    const validationError = validateUploadForm({
      title,
      content: summaryText,
      pdfFile,
    });
    if (validationError) {
      setError(validationError);
      return;
    }

    // Keep only fully filled MCQ questions if the teacher added any
    const validQuiz = [];
    for (let i = 0; i < questions.length; i += 1) {
      const q = questions[i];
      const filledOptions = q.options.map((o) => o.trim());
      if (!q.question.trim() || filledOptions.some((o) => !o)) {
        setError(
          `Please complete Question ${i + 1} and all four answer options, or remove the incomplete question.`
        );
        return;
      }
      validQuiz.push({
        question: q.question.trim(),
        options: filledOptions,
        correctIndex: Number(q.correctIndex),
        explanation:
          q.explanation.trim() ||
          `Correct answer: ${filledOptions[Number(q.correctIndex)]}.`,
      });
    }

    setSubmitting(true);
    try {
      const created = await uploadTeacherResource(
        {
          title,
          classLevel,
          subject,
          language,
          type,
          summaryText,
          pdfFile,
          quiz: validQuiz,
        },
        user
      );
      onUploaded(created);
      // Reset fields after publishing
      setTitle('');
      setSummaryText('');
      setPdfFile(null);
      setQuestions([]);
      onClose();
    } catch (err) {
      setError(err?.message || 'Unable to upload resource. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="upload-modal-title"
      className="fixed inset-0 z-50 bg-stone-900/50 backdrop-blur-[1px] flex items-center justify-center p-3 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-stone-200 rounded-xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden shadow-xl">
        <div className="px-5 sm:px-6 py-4 border-b border-stone-200 bg-[#FFFBF5] flex items-center justify-between gap-4">
          <div>
            <h2
              id="upload-modal-title"
              className="font-display text-lg font-bold text-stone-900"
            >
              Upload Teacher Notes or Chapter Summary
            </h2>
            <p className="text-xs text-stone-600 mt-0.5">
              Share a PDF handout or study summary with students across Karnataka government schools.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close upload modal"
            className="p-2 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1">
          <div>
            <label
              htmlFor="upload-title"
              className="block text-sm font-medium text-stone-800 mb-1"
            >
              Chapter or Notes Title
            </label>
            <input
              id="upload-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Acids, Bases and Salts — Revision Notes"
              className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30 focus:border-[#EA580C]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="upload-class"
                className="block text-sm font-medium text-stone-800 mb-1"
              >
                Class (1 to 10)
              </label>
              <select
                id="upload-class"
                value={classLevel}
                onChange={(e) => setClassLevel(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30 focus:border-[#EA580C]"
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
                htmlFor="upload-subject"
                className="block text-sm font-medium text-stone-800 mb-1"
              >
                Subject
              </label>
              <select
                id="upload-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30 focus:border-[#EA580C]"
              >
                {SUBJECTS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="upload-language"
                className="block text-sm font-medium text-stone-800 mb-1"
              >
                Language
              </label>
              <select
                id="upload-language"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30 focus:border-[#EA580C]"
              >
                {LANGUAGES.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="upload-type"
                className="block text-sm font-medium text-stone-800 mb-1"
              >
                Content Type
              </label>
              <select
                id="upload-type"
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30 focus:border-[#EA580C]"
              >
                {CONTENT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* PDF File Input */}
          <div>
            <label
              htmlFor="upload-pdf"
              className="block text-sm font-medium text-stone-800 mb-1"
            >
              PDF File (Optional — uploaded to Supabase Storage bucket “teacher-pdfs”)
            </label>
            <div className="border border-dashed border-stone-300 rounded-lg p-4 bg-[#FFFBF5]">
              <input
                id="upload-pdf"
                type="file"
                accept=".pdf,application/pdf"
                onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
                className="block w-full text-sm text-stone-700 file:mr-3 file:py-2 file:px-3.5 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-amber-100 file:text-stone-900 hover:file:bg-amber-200 cursor-pointer"
              />
              {pdfFile && (
                <div className="mt-2.5 flex items-center justify-between gap-2 text-xs text-stone-700">
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <FileText className="w-4 h-4 text-[#EA580C] shrink-0" aria-hidden="true" />
                    <span className="truncate">{pdfFile.name}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setPdfFile(null)}
                    className="text-red-700 hover:underline font-medium cursor-pointer shrink-0"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Summary Textarea */}
          <div>
            <label
              htmlFor="upload-summary"
              className="block text-sm font-medium text-stone-800 mb-1"
            >
              Text Summary / Study Notes
            </label>
            <textarea
              id="upload-summary"
              rows={4}
              value={summaryText}
              onChange={(e) => setSummaryText(e.target.value)}
              placeholder="Paste chapter notes or key revision paragraphs here (separate paragraphs with a blank line)..."
              className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30 focus:border-[#EA580C]"
            />
          </div>

          {/* Optional MCQ Quiz Builder */}
          <div className="pt-3 border-t border-stone-200 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold text-stone-900">
                  Optional Practice Quiz Questions
                </h3>
                <p className="text-xs text-stone-500">
                  Add multiple-choice questions so students can self-check after reading.
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddQuestion}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-300 text-xs font-semibold text-stone-800 hover:bg-stone-50 cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add Question</span>
              </button>
            </div>

            {questions.map((q, qIdx) => (
              <div
                key={qIdx}
                className="p-4 rounded-lg bg-[#FFFBF5] border border-stone-200 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-stone-700">
                    Question {qIdx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemoveQuestion(qIdx)}
                    aria-label={`Remove Question ${qIdx + 1}`}
                    className="inline-flex items-center gap-1 text-xs text-red-700 hover:underline cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Remove</span>
                  </button>
                </div>

                <input
                  type="text"
                  aria-label={`Question ${qIdx + 1} text`}
                  value={q.question}
                  onChange={(e) => updateQuestion(qIdx, 'question', e.target.value)}
                  placeholder="Enter question..."
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm text-stone-900 focus:outline-none focus:border-[#EA580C]"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, optIdx) => (
                    <input
                      key={optIdx}
                      type="text"
                      aria-label={`Question ${qIdx + 1} Option ${optIdx + 1}`}
                      value={opt}
                      onChange={(e) => updateOption(qIdx, optIdx, e.target.value)}
                      placeholder={`Option ${String.fromCharCode(65 + optIdx)}`}
                      className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm text-stone-900 focus:outline-none focus:border-[#EA580C]"
                    />
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label
                      htmlFor={`correct-opt-${qIdx}`}
                      className="block text-xs font-medium text-stone-600 mb-1"
                    >
                      Correct Answer
                    </label>
                    <select
                      id={`correct-opt-${qIdx}`}
                      value={q.correctIndex}
                      onChange={(e) =>
                        updateQuestion(qIdx, 'correctIndex', Number(e.target.value))
                      }
                      className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm text-stone-900"
                    >
                      <option value={0}>Option A</option>
                      <option value={1}>Option B</option>
                      <option value={2}>Option C</option>
                      <option value={3}>Option D</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor={`explain-opt-${qIdx}`}
                      className="block text-xs font-medium text-stone-600 mb-1"
                    >
                      Short Explanation (Optional)
                    </label>
                    <input
                      id={`explain-opt-${qIdx}`}
                      type="text"
                      value={q.explanation}
                      onChange={(e) => updateQuestion(qIdx, 'explanation', e.target.value)}
                      placeholder="Why this answer is right"
                      className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm text-stone-900"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {error && (
            <div
              role="alert"
              className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
            >
              {error}
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-2 border-t border-stone-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 min-h-[40px] rounded-lg border border-stone-300 bg-white text-stone-700 text-sm font-medium hover:bg-stone-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-[#EA580C] text-white text-sm font-semibold hover:bg-[#C2410C] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Upload className="w-4 h-4" aria-hidden="true" />
              <span>{submitting ? 'Publishing...' : 'Publish to Library'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

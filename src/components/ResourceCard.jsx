import { useState } from 'react';
import { BookOpen, FileText, HelpCircle, Trash2 } from 'lucide-react';

export default function ResourceCard({
  resource,
  canDelete = false,
  onOpenReader,
  onOpenQuiz,
  onDeleteResource,
}) {
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const hasQuiz = Array.isArray(resource.quiz) && resource.quiz.length > 0;
  const isPdf = Boolean(resource.pdfUrl);

  async function handleConfirmDelete() {
    if (!onDeleteResource) return;
    setDeleting(true);
    try {
      await onDeleteResource(resource);
    } finally {
      setDeleting(false);
      setConfirmingDelete(false);
    }
  }

  return (
    <article className="bg-white border border-stone-200 rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-amber-400 transition-colors">
      <div className="space-y-2.5">
        {/* Clean unboxed metadata kicker */}
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs font-medium text-stone-600">
          <div className="flex flex-wrap items-center gap-x-1.5">
            <span className="text-[#EA580C] font-semibold whitespace-nowrap">
              Class {resource.classLevel}
            </span>
            <span aria-hidden="true" className="text-stone-300">·</span>
            <span className="whitespace-nowrap">{resource.subject}</span>
            {resource.language !== resource.subject && (
              <>
                <span aria-hidden="true" className="text-stone-300">·</span>
                <span className="whitespace-nowrap">{resource.language}</span>
              </>
            )}
          </div>
          <span className="text-stone-800 font-semibold whitespace-nowrap">
            {resource.type}
          </span>
        </div>

        <h3 className="font-display text-lg font-bold text-stone-900 leading-snug">
          {resource.title}
        </h3>

        <p className="text-sm text-stone-600 leading-relaxed line-clamp-3">
          {resource.excerpt}
        </p>

        <p className="text-xs text-stone-500 pt-1">
          {resource.attribution}
        </p>
      </div>

      <div className="pt-3 border-t border-stone-100">
        {confirmingDelete ? (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-red-800">
              Delete this upload?
            </span>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setConfirmingDelete(false)}
                className="px-3 py-2 min-h-[40px] rounded-lg border border-stone-300 bg-white text-stone-700 text-xs font-semibold hover:bg-stone-50 transition-colors cursor-pointer whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirmDelete}
                aria-label={`Confirm delete ${resource.title}`}
                className="px-3 py-2 min-h-[40px] rounded-lg bg-red-600 text-white text-xs font-semibold hover:bg-red-700 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
              >
                {deleting ? 'Deleting...' : 'Confirm Delete'}
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenReader(resource)}
              aria-label={`${isPdf ? 'Open PDF' : 'Read'} ${resource.title}`}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg bg-[#EA580C] text-white text-sm font-semibold hover:bg-[#C2410C] transition-colors cursor-pointer whitespace-nowrap"
            >
              {isPdf ? (
                <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span>{isPdf ? 'Open PDF' : 'Read / Open PDF'}</span>
            </button>

            {hasQuiz && (
              <button
                type="button"
                onClick={() => onOpenQuiz(resource)}
                aria-label={`Take Quiz for ${resource.title}`}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg bg-amber-50 text-stone-900 border border-amber-300 text-sm font-semibold hover:bg-amber-100 transition-colors cursor-pointer whitespace-nowrap"
              >
                <HelpCircle className="w-4 h-4 text-[#EA580C] shrink-0" aria-hidden="true" />
                <span>Take Quiz ({resource.quiz.length})</span>
              </button>
            )}

            {canDelete && (
              <button
                type="button"
                onClick={() => setConfirmingDelete(true)}
                aria-label={`Delete ${resource.title}`}
                title="Delete your uploaded resource"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-stone-200 bg-white text-stone-600 hover:text-red-700 hover:border-red-300 hover:bg-red-50 transition-colors cursor-pointer shrink-0"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

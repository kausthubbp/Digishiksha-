import { useEffect, useState } from 'react';
import { X, Download, HelpCircle, FileText, Trash2 } from 'lucide-react';

export default function ReaderModal({
  resource,
  canDelete = false,
  onClose,
  onStartQuiz,
  onDeleteResource,
}) {
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setConfirmingDelete(false);
    setDeleting(false);
  }, [resource?.id]);

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!resource) return null;

  const hasQuiz = Array.isArray(resource.quiz) && resource.quiz.length > 0;
  const paragraphs = Array.isArray(resource.content) ? resource.content : [];
  const takeaways = Array.isArray(resource.keyTakeaways) ? resource.keyTakeaways : [];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reader-modal-title"
      className="fixed inset-0 z-50 bg-stone-900/50 backdrop-blur-[1px] flex items-center justify-center p-3 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-stone-200 rounded-xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden shadow-xl">
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-stone-200 flex items-start justify-between gap-4 bg-[#FFFBF5]">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-stone-600">
              <span className="text-[#EA580C] font-semibold">Class {resource.classLevel}</span>
              <span aria-hidden="true">·</span>
              <span>{resource.subject}</span>
              <span aria-hidden="true">·</span>
              <span>{resource.language}</span>
              <span aria-hidden="true">·</span>
              <span>{resource.type}</span>
            </div>
            <h2
              id="reader-modal-title"
              className="font-display text-lg sm:text-xl font-bold text-stone-900 leading-snug"
            >
              {resource.title}
            </h2>
            <p className="text-xs text-stone-500">{resource.attribution}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close reader"
            className="p-2 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1">
          {resource.pdfUrl && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-lg bg-amber-50 border border-amber-200">
                <div className="flex items-center gap-2.5 min-w-0">
                  <FileText className="w-5 h-5 text-[#EA580C] shrink-0" aria-hidden="true" />
                  <span className="text-sm font-medium text-stone-900 truncate">
                    {resource.pdfFileName || 'Teacher Uploaded Notes.pdf'}
                  </span>
                </div>
                <a
                  href={resource.pdfUrl}
                  download={resource.pdfFileName || `${resource.title}.pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#EA580C] text-white text-xs font-semibold hover:bg-[#C2410C] transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
              </div>

              <div className="border border-stone-200 rounded-lg overflow-hidden bg-stone-50">
                <iframe
                  title={resource.title}
                  src={resource.pdfUrl}
                  className="w-full h-[380px] sm:h-[440px]"
                />
              </div>
            </div>
          )}

          {paragraphs.length > 0 && (
            <div className="space-y-4">
              <h3 className="font-display text-base font-bold text-stone-900">
                Chapter Study Notes
              </h3>
              <div className="space-y-3.5 text-[15px] text-stone-800 leading-relaxed max-w-[68ch]">
                {paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          )}

          {takeaways.length > 0 && (
            <div className="p-4 sm:p-5 rounded-lg bg-[#FFFBF5] border border-amber-200/80 space-y-2.5">
              <h3 className="font-display text-sm font-bold text-stone-900">
                Key Points to Remember
              </h3>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-stone-700 leading-relaxed">
                {takeaways.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 sm:px-6 py-3.5 border-t border-stone-200 bg-[#FFFBF5] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 min-h-[40px] rounded-lg border border-stone-300 bg-white text-stone-700 text-sm font-medium hover:bg-stone-50 transition-colors cursor-pointer"
            >
              Close
            </button>

            {canDelete && !confirmingDelete && (
              <button
                type="button"
                onClick={() => setConfirmingDelete(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg border border-red-200 bg-white text-red-700 text-sm font-semibold hover:bg-red-50 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Trash2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Delete Upload</span>
              </button>
            )}

            {canDelete && confirmingDelete && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={deleting}
                  onClick={async () => {
                    if (!onDeleteResource) return;
                    setDeleting(true);
                    try {
                      await onDeleteResource(resource);
                    } finally {
                      setDeleting(false);
                    }
                  }}
                  className="px-3.5 py-2 min-h-[40px] rounded-lg bg-red-600 text-white text-sm font-semibold hover:bg-red-700 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {deleting ? 'Deleting...' : 'Confirm Delete'}
                </button>
                <button
                  type="button"
                  disabled={deleting}
                  onClick={() => setConfirmingDelete(false)}
                  className="px-3 py-2 min-h-[40px] rounded-lg border border-stone-300 bg-white text-stone-700 text-sm font-medium hover:bg-stone-50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>

          {hasQuiz && (
            <button
              type="button"
              onClick={() => onStartQuiz(resource)}
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-[#EA580C] text-white text-sm font-semibold hover:bg-[#C2410C] transition-colors cursor-pointer whitespace-nowrap"
            >
              <HelpCircle className="w-4 h-4" aria-hidden="true" />
              <span>Take Chapter Quiz ({resource.quiz.length} Questions)</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

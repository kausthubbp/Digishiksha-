import { useState, useMemo } from 'react';
import { Star, MessageSquarePlus } from 'lucide-react';
import {
  summarizeSurveyResponses,
  validateSurveySubmission,
} from '../lib/digishikshaLogic.js';
import { submitSurveyResponse } from '../lib/supabaseClient.js';

const STAKEHOLDER_ROLES = ['Student', 'Teacher', 'Headmaster'];

const ACCESS_CHALLENGES = [
  'Limited internet bandwidth at school or home',
  'Shared computer lab with few desktops',
  'Need more Kannada medium study material',
  'Reading notes on basic smartphone screens',
  'Need downloadable PDFs for offline printing',
];

export default function CommunitySurvey({ user, responses, onSurveySubmitted }) {
  const defaultRole = user?.role === 'teacher' ? 'Teacher' : 'Student';
  const [rating, setRating] = useState(0);
  const [stakeholderRole, setStakeholderRole] = useState(defaultRole);
  const [schoolName, setSchoolName] = useState(user?.schoolName || '');
  const [challenges, setChallenges] = useState([]);
  const [feedback, setFeedback] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const summary = useMemo(
    () => summarizeSurveyResponses(responses),
    [responses]
  );

  function toggleChallenge(label) {
    setChallenges((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmittedNotice(false);

    const validationError = validateSurveySubmission({
      rating,
      stakeholderRole,
      feedback,
      challenges,
    });
    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const created = await submitSurveyResponse({
        rating,
        stakeholderRole,
        schoolName,
        challenges,
        feedback,
        submittedBy: user?.name || stakeholderRole,
      });
      onSurveySubmitted(created);
      setRating(0);
      setChallenges([]);
      setFeedback('');
      setSubmittedNotice(true);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-stone-900">
          Community Usability Survey
        </h1>
        <p className="text-sm text-stone-600 mt-1 max-w-2xl">
          Share genuine feedback on how DigiShiksha works in your classroom. Every response recorded
          here comes directly from real students, teachers, and headmasters — never pre-filled data.
        </p>
      </div>

      {/* Live summary strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-stone-200 rounded-xl p-5">
          <p className="text-xs font-medium text-stone-500">Recorded Responses</p>
          <p
            data-testid="survey-response-count"
            className="font-display text-3xl font-bold text-stone-900 mt-1 tabular-nums"
          >
            {summary.totalResponses}
          </p>
        </div>

        <div className="bg-white border border-stone-200 rounded-xl p-5">
          <p className="text-xs font-medium text-stone-500">Average Usability Rating</p>
          <p
            data-testid="survey-average-rating"
            className="font-display text-3xl font-bold text-[#EA580C] mt-1 tabular-nums"
          >
            {summary.averageRating !== null ? `${summary.averageRating} / 5` : 'No ratings yet'}
          </p>
        </div>

        <div className="bg-white border border-stone-200 rounded-xl p-5">
          <p className="text-xs font-medium text-stone-500">By Stakeholder Role</p>
          <p className="text-sm text-stone-700 mt-2 tabular-nums">
            Student: {summary.roleCounts.Student} · Teacher: {summary.roleCounts.Teacher} ·
            Headmaster: {summary.roleCounts.Headmaster}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Survey submission form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 bg-white border border-stone-200 rounded-xl p-5 space-y-4"
        >
          <h2 className="font-display text-lg font-bold text-stone-900">
            Submit Your Feedback
          </h2>

          {/* 1-5 Star Rating */}
          <div>
            <span className="block text-sm font-medium text-stone-800 mb-2">
              Usability Rating (1 to 5 Stars)
            </span>
            <div className="flex items-center gap-2" role="radiogroup" aria-label="Usability star rating">
              {[1, 2, 3, 4, 5].map((starValue) => {
                const active = starValue <= rating;
                return (
                  <button
                    key={starValue}
                    type="button"
                    role="radio"
                    aria-checked={rating === starValue}
                    aria-label={`${starValue} ${starValue === 1 ? 'Star' : 'Stars'}`}
                    onClick={() => setRating(starValue)}
                    className={`w-11 h-11 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                      active
                        ? 'bg-amber-50 border-[#F59E0B] text-[#EA580C]'
                        : 'bg-white border-stone-300 text-stone-400 hover:border-amber-400'
                    }`}
                  >
                    <Star
                      className="w-5 h-5"
                      fill={active ? '#F59E0B' : 'none'}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
              {rating > 0 && (
                <span className="text-xs font-semibold text-stone-700 ml-1 tabular-nums">
                  {rating} / 5
                </span>
              )}
            </div>
          </div>

          {/* Stakeholder Role */}
          <div>
            <span className="block text-sm font-medium text-stone-800 mb-2">
              Stakeholder Role
            </span>
            <div className="grid grid-cols-3 gap-2">
              {STAKEHOLDER_ROLES.map((roleOption) => (
                <button
                  key={roleOption}
                  type="button"
                  onClick={() => setStakeholderRole(roleOption)}
                  aria-pressed={stakeholderRole === roleOption}
                  className={`py-2 px-3 min-h-[40px] rounded-lg border text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    stakeholderRole === roleOption
                      ? 'bg-[#EA580C] text-white border-[#EA580C]'
                      : 'bg-white text-stone-700 border-stone-300 hover:bg-amber-50'
                  }`}
                >
                  {roleOption}
                </button>
              ))}
            </div>
          </div>

          {/* School Name */}
          <div>
            <label
              htmlFor="survey-school"
              className="block text-sm font-medium text-stone-800 mb-1"
            >
              School Name / Taluk (Optional)
            </label>
            <input
              id="survey-school"
              type="text"
              value={schoolName}
              onChange={(e) => setSchoolName(e.target.value)}
              placeholder="e.g., GHPS Hassan"
              className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm text-stone-900 focus:outline-none focus:border-[#EA580C]"
            />
          </div>

          {/* Access Challenges */}
          <fieldset className="space-y-2">
            <legend className="text-sm font-medium text-stone-800 mb-1">
              School Access Challenges Observed
            </legend>
            {ACCESS_CHALLENGES.map((challenge) => {
              const checked = challenges.includes(challenge);
              return (
                <label
                  key={challenge}
                  className="flex items-start gap-2.5 text-sm text-stone-700 cursor-pointer py-1"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleChallenge(challenge)}
                    className="mt-0.5 w-4 h-4 accent-[#EA580C] rounded cursor-pointer"
                  />
                  <span>{challenge}</span>
                </label>
              );
            })}
          </fieldset>

          {/* Written feedback */}
          <div>
            <label
              htmlFor="survey-feedback"
              className="block text-sm font-medium text-stone-800 mb-1"
            >
              Comments or Suggestions
            </label>
            <textarea
              id="survey-feedback"
              rows={3}
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="What helped most, or what should we improve for your school?"
              className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm text-stone-900 focus:outline-none focus:border-[#EA580C]"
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

          {submittedNotice && (
            <div
              role="status"
              className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-sm text-emerald-900"
            >
              Thank you — your feedback has been recorded.
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-[#EA580C] text-white text-sm font-semibold hover:bg-[#C2410C] disabled:opacity-60 transition-colors cursor-pointer"
          >
            <MessageSquarePlus className="w-4 h-4" aria-hidden="true" />
            <span>{submitting ? 'Submitting...' : 'Submit Survey Response'}</span>
          </button>
        </form>

        {/* Recorded Community Responses (Honest empty state when 0) */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-display text-lg font-bold text-stone-900">
            Community Responses ({responses.length})
          </h2>

          {responses.length === 0 ? (
            <div
              data-testid="survey-empty-state"
              className="bg-white border border-stone-200 rounded-xl p-8 text-center space-y-2"
            >
              <p className="font-display text-base font-bold text-stone-900">
                0 reviews recorded yet
              </p>
              <p className="text-sm text-stone-600 max-w-md mx-auto leading-relaxed">
                DigiShiksha does not display sample or placeholder reviews. Be the first student,
                teacher, or headmaster to record genuine usability feedback using the form.
              </p>
            </div>
          ) : (
            <div className="space-y-3.5">
              {responses.map((item) => (
                <article
                  key={item.id}
                  className="bg-white border border-stone-200 rounded-xl p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-x-2 text-xs text-stone-600">
                      <span className="font-semibold text-stone-900">
                        {item.stakeholder_role}
                      </span>
                      {item.submitted_by && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{item.submitted_by}</span>
                        </>
                      )}
                      {item.school_name && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{item.school_name}</span>
                        </>
                      )}
                    </div>

                    <span className="inline-flex items-center gap-1 text-sm font-bold text-[#EA580C] tabular-nums">
                      <Star className="w-4 h-4" fill="#F59E0B" aria-hidden="true" />
                      <span>{item.rating} / 5</span>
                    </span>
                  </div>

                  {item.feedback && (
                    <p className="text-sm text-stone-800 leading-relaxed">
                      {item.feedback}
                    </p>
                  )}

                  {Array.isArray(item.challenges) && item.challenges.length > 0 && (
                    <p className="text-xs text-stone-600 pt-2 border-t border-stone-100">
                      <span className="font-semibold text-stone-700">Access challenges: </span>
                      {item.challenges.join(' · ')}
                    </p>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

import { useState, useEffect, useMemo } from 'react';
import {
  BookOpen,
  Search,
  Upload,
  LogOut,
  RotateCcw,
} from 'lucide-react';
import {
  CLASSES,
  CONTENT_TYPES,
  LANGUAGES,
  SUBJECTS,
} from './data/curriculumData.js';
import { canDeleteResource, filterResources } from './lib/digishikshaLogic.js';
import {
  createDemoProfile,
  deleteTeacherResource,
  fetchDoubts,
  fetchQuizAttempts,
  fetchResources,
  fetchSurveyResponses,
  getSavedSession,
  signOutUser,
} from './lib/supabaseClient.js';
import AuthScreen from './components/AuthScreen.jsx';
import ResourceCard from './components/ResourceCard.jsx';
import ReaderModal from './components/ReaderModal.jsx';
import QuizModal from './components/QuizModal.jsx';
import UploadModal from './components/UploadModal.jsx';
import QuizScores from './components/QuizScores.jsx';
import DoubtForum from './components/DoubtForum.jsx';
import CommunitySurvey from './components/CommunitySurvey.jsx';

const NAV_TABS = [
  { id: 'library', label: 'Library' },
  { id: 'scores', label: 'Quiz Scores' },
  { id: 'doubts', label: 'Doubt Forum' },
  { id: 'survey', label: 'Community Survey' },
];

export default function App() {
  const [user, setUser] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const auto = params.get('autostart');
    if (auto === 'teacher') return createDemoProfile('teacher');
    if (auto === '1' || auto === 'student') return createDemoProfile('student');
    return getSavedSession();
  });

  const [activeTab, setActiveTab] = useState('library');
  const [resources, setResources] = useState([]);
  const [quizAttempts, setQuizAttempts] = useState([]);
  const [doubts, setDoubts] = useState([]);
  const [surveys, setSurveys] = useState([]);
  const [loadingData, setLoadingData] = useState(true);

  // Digital Library filters
  const [search, setSearch] = useState('');
  const [classLevel, setClassLevel] = useState('all');
  const [language, setLanguage] = useState('all');
  const [subject, setSubject] = useState('all');
  const [contentType, setContentType] = useState('all');

  // Modals
  const [readerResource, setReaderResource] = useState(null);
  const [quizResource, setQuizResource] = useState(null);
  const [uploadOpen, setUploadOpen] = useState(false);

  useEffect(() => {
    let mounted = true;
    async function loadAllData() {
      setLoadingData(true);
      try {
        const [loadedResources, loadedScores, loadedDoubts, loadedSurveys] =
          await Promise.all([
            fetchResources(),
            fetchQuizAttempts(),
            fetchDoubts(),
            fetchSurveyResponses(),
          ]);
        if (!mounted) return;
        setResources(loadedResources);
        setQuizAttempts(loadedScores);
        setDoubts(loadedDoubts);
        setSurveys(loadedSurveys);
      } finally {
        if (mounted) setLoadingData(false);
      }
    }
    loadAllData();
    return () => {
      mounted = false;
    };
  }, [user?.id]);

  const filteredResources = useMemo(
    () =>
      filterResources(resources, {
        search,
        classLevel,
        language,
        subject,
        type: contentType,
      }),
    [resources, search, classLevel, language, subject, contentType]
  );

  const hasActiveFilters =
    search.trim() !== '' ||
    classLevel !== 'all' ||
    language !== 'all' ||
    subject !== 'all' ||
    contentType !== 'all';

  function resetLibraryFilters() {
    setSearch('');
    setClassLevel('all');
    setLanguage('all');
    setSubject('all');
    setContentType('all');
  }

  async function handleSignOut() {
    await signOutUser();
    setUser(null);
    setActiveTab('library');
    setReaderResource(null);
    setQuizResource(null);
    setUploadOpen(false);
  }

  async function handleDeleteResource(resource) {
    if (!canDeleteResource(resource, user)) return;
    await deleteTeacherResource(resource);
    setResources((prev) => prev.filter((item) => item.id !== resource.id));
    if (readerResource?.id === resource.id) {
      setReaderResource(null);
    }
    if (quizResource?.id === resource.id) {
      setQuizResource(null);
    }
  }

  if (!user) {
    return <AuthScreen onAuthenticated={(profile) => setUser(profile)} />;
  }

  const isTeacher = user.role === 'teacher';

  return (
    <div className="min-h-screen bg-[#FFFBF5] text-stone-900 flex flex-col">
      {/* 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-[#FFFBF5]/95 backdrop-blur-xs border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Brand wordmark (single line) */}
          <button
            type="button"
            onClick={() => setActiveTab('library')}
            className="inline-flex items-center gap-2.5 text-left cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="w-8 h-8 rounded-lg bg-[#EA580C] text-white flex items-center justify-center shrink-0">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight text-stone-900">
              DigiShiksha
            </span>
          </button>

          {/* Zone 2: Primary navigation links (desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6"
          >
            {NAV_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`py-1.5 text-sm font-semibold border-b-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-[#EA580C] border-[#EA580C]'
                      : 'text-stone-600 border-transparent hover:text-stone-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary header action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg border border-stone-300 bg-white text-stone-800 text-xs sm:text-sm font-semibold hover:bg-stone-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <LogOut className="w-4 h-4 text-stone-500 shrink-0" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Mobile navigation row */}
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-stone-200/80 px-3 flex items-center justify-between gap-1"
        >
          {NAV_TABS.map((tab) => {
            const active = activeTab === tab.id;
            const mobileLabel = tab.id === 'survey' ? 'Survey' : tab.label;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                aria-label={tab.label}
                aria-current={active ? 'page' : undefined}
                className={`py-2.5 px-1.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-[#EA580C] border-[#EA580C]'
                    : 'text-stone-600 border-transparent'
                }`}
              >
                {mobileLabel}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeTab === 'library' && (
          <section className="space-y-6">
            {/* Page header with logged-in context + Teacher-only Upload action */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs sm:text-sm font-medium text-stone-600">
                  Signed in as <span className="font-semibold text-stone-900">{user.name}</span>
                  {' · '}
                  {isTeacher
                    ? `Teacher (${user.subject || 'All Subjects'})`
                    : `Student (Class ${user.classLevel || 10})`}
                  {user.schoolName ? ` · ${user.schoolName}` : ''}
                </p>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-stone-900">
                  Digital Library
                </h1>
              </div>

              {isTeacher && (
                <button
                  type="button"
                  onClick={() => setUploadOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-[#EA580C] text-white text-sm font-semibold hover:bg-[#C2410C] transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
                >
                  <Upload className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Upload PDF / Notes</span>
                </button>
              )}
            </div>

            {/* Filter Panel */}
            <div className="bg-white border border-stone-200 rounded-xl p-4 sm:p-5 space-y-4">
              {/* Row 1: Search + Class + Language */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                <div className="sm:col-span-6">
                  <label
                    htmlFor="library-search"
                    className="block text-xs font-medium text-stone-600 mb-1"
                  >
                    Search Chapter Title
                  </label>
                  <div className="relative">
                    <Search
                      className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="library-search"
                      type="search"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search by chapter title, keyword, or author..."
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-lg border border-stone-300 text-sm text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#EA580C]/25 focus:border-[#EA580C]"
                    />
                  </div>
                </div>

                <div className="sm:col-span-3">
                  <label
                    htmlFor="library-class"
                    className="block text-xs font-medium text-stone-600 mb-1"
                  >
                    Class (1–10)
                  </label>
                  <select
                    id="library-class"
                    value={classLevel}
                    onChange={(e) => setClassLevel(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border border-stone-300 text-sm text-stone-900 bg-white focus:outline-none focus:border-[#EA580C]"
                  >
                    <option value="all">All Classes</option>
                    {CLASSES.map((c) => (
                      <option key={c} value={c}>
                        Class {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-3">
                  <label
                    htmlFor="library-language"
                    className="block text-xs font-medium text-stone-600 mb-1"
                  >
                    Language
                  </label>
                  <select
                    id="library-language"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border border-stone-300 text-sm text-stone-900 bg-white focus:outline-none focus:border-[#EA580C]"
                  >
                    <option value="all">All Languages</option>
                    {LANGUAGES.map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Row 2: Subject filter buttons */}
              <div className="space-y-1.5">
                <span className="block text-xs font-medium text-stone-600">Subject</span>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by subject">
                  {['all', ...SUBJECTS].map((subj) => {
                    const active = subject === subj;
                    return (
                      <button
                        key={subj}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSubject(subj)}
                        className={`px-3 py-1.5 min-h-[36px] rounded-lg text-xs sm:text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-stone-900 text-white border-stone-900'
                            : 'bg-[#FFFBF5] text-stone-700 border-stone-200 hover:border-amber-400'
                        }`}
                      >
                        {subj === 'all' ? 'All Subjects' : subj}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Row 3: Content Type filter buttons */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-stone-100">
                <div className="space-y-1.5">
                  <span className="block text-xs font-medium text-stone-600">Content Type</span>
                  <div
                    className="flex flex-wrap gap-1.5"
                    role="group"
                    aria-label="Filter by content type"
                  >
                    {['all', ...CONTENT_TYPES].map((t) => {
                      const active = contentType === t;
                      return (
                        <button
                          key={t}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setContentType(t)}
                          className={`px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-[#EA580C] text-white'
                              : 'bg-stone-100 text-stone-700 hover:bg-amber-100'
                          }`}
                        >
                          {t === 'all' ? 'All' : t}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center gap-3 self-start sm:self-end shrink-0">
                  <span className="text-xs font-medium text-stone-500 tabular-nums whitespace-nowrap">
                    Showing {filteredResources.length} of {resources.length}
                  </span>
                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={resetLibraryFilters}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#EA580C] hover:underline cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Resources Grid */}
            {loadingData ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {[1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className="h-56 bg-white border border-stone-200 rounded-xl p-5 animate-pulse"
                  />
                ))}
              </div>
            ) : filteredResources.length === 0 ? (
              <div className="bg-white border border-stone-200 rounded-xl p-8 text-center space-y-3">
                <h2 className="font-display text-lg font-bold text-stone-900">
                  No chapters match your current filters
                </h2>
                <p className="text-sm text-stone-600 max-w-md mx-auto">
                  Try selecting All Classes or All Languages to explore available Karnataka
                  DSERT and teacher-uploaded resources.
                </p>
                <button
                  type="button"
                  onClick={resetLibraryFilters}
                  className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-lg bg-[#EA580C] text-white text-sm font-semibold hover:bg-[#C2410C] cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div
                data-testid="library-grid"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
              >
                {filteredResources.map((item) => (
                  <ResourceCard
                    key={item.id}
                    resource={item}
                    canDelete={canDeleteResource(item, user)}
                    onOpenReader={(res) => setReaderResource(res)}
                    onOpenQuiz={(res) => setQuizResource(res)}
                    onDeleteResource={handleDeleteResource}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {activeTab === 'scores' && (
          <QuizScores
            user={user}
            attempts={quizAttempts}
            onGoToLibrary={() => setActiveTab('library')}
          />
        )}

        {activeTab === 'doubts' && (
          <DoubtForum
            user={user}
            doubts={doubts}
            onDoubtsChanged={(nextDoubts) => setDoubts(nextDoubts)}
          />
        )}

        {activeTab === 'survey' && (
          <CommunitySurvey
            user={user}
            responses={surveys}
            onSurveySubmitted={(newEntry) =>
              setSurveys((prev) => [newEntry, ...prev])
            }
          />
        )}
      </main>

      {/* Modals */}
      <ReaderModal
        resource={readerResource}
        canDelete={canDeleteResource(readerResource, user)}
        onClose={() => setReaderResource(null)}
        onStartQuiz={(res) => {
          setReaderResource(null);
          setQuizResource(res);
        }}
        onDeleteResource={handleDeleteResource}
      />

      <QuizModal
        resource={quizResource}
        user={user}
        onClose={() => setQuizResource(null)}
        onAttemptSaved={(record) =>
          setQuizAttempts((prev) => [record, ...prev])
        }
        onViewScores={() => setActiveTab('scores')}
      />

      {isTeacher && (
        <UploadModal
          isOpen={uploadOpen}
          user={user}
          onClose={() => setUploadOpen(false)}
          onUploaded={(newResource) =>
            setResources((prev) => [newResource, ...prev])
          }
        />
      )}
    </div>
  );
}

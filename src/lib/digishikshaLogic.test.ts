import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_RESOURCES, INITIAL_DEMO_SCORES } from '../data/curriculumData.js';
import {
  filterResources,
  calculateQuizResult,
  summarizeStudentScores,
  filterTeacherScores,
  summarizeSurveyResponses,
  validateUploadForm,
  validateSurveySubmission,
  canDeleteResource,
} from './digishikshaLogic.js';

test('filterResources filters by class, language, subject, type, and search query', () => {
  const class10Science = filterResources(INITIAL_RESOURCES, {
    classLevel: 10,
    subject: 'Science',
  });
  assert.equal(class10Science.length, 1);
  assert.equal(class10Science[0].id, 'dsert-10-sci-elec');

  const kannadaOnly = filterResources(INITIAL_RESOURCES, { language: 'Kannada' });
  assert.equal(kannadaOnly.length, 2);

  const hindiOnly = filterResources(INITIAL_RESOURCES, { language: 'Hindi' });
  assert.equal(hindiOnly.length, 1);
  assert.equal(hindiOnly[0].classLevel, 10);

  const teacherPdfs = filterResources(INITIAL_RESOURCES, {
    type: 'Teacher PDF Notes',
  });
  assert.equal(teacherPdfs.length, 2);

  const searchResult = filterResources(INITIAL_RESOURCES, {
    search: 'Vijayanagara',
  });
  assert.equal(searchResult.length, 1);
  assert.equal(searchResult[0].subject, 'Social Science');
});

test('calculateQuizResult computes exact score, percentage, and status labels', () => {
  const quiz = INITIAL_RESOURCES[0].quiz; // 4 questions
  const perfect = calculateQuizResult(
    quiz,
    quiz.map((q) => q.correctIndex)
  );
  assert.deepEqual(perfect, {
    score: 4,
    total: 4,
    percentage: 100,
    status: 'Excellent',
  });

  const partial = calculateQuizResult(quiz, [
    quiz[0].correctIndex,
    quiz[1].correctIndex,
    quiz[2].correctIndex,
    (quiz[3].correctIndex + 1) % 4,
  ]);
  assert.deepEqual(partial, {
    score: 3,
    total: 4,
    percentage: 75,
    status: 'Good Progress',
  });

  const empty = calculateQuizResult([], []);
  assert.equal(empty.total, 0);
});

test('summarizeStudentScores handles empty and populated score lists', () => {
  assert.deepEqual(summarizeStudentScores([]), {
    totalQuizzes: 0,
    averagePercentage: 0,
    bestPercentage: 0,
  });

  const summary = summarizeStudentScores([
    { score: 3, total: 4 }, // 75%
    { score: 4, total: 4 }, // 100%
  ]);
  assert.deepEqual(summary, {
    totalQuizzes: 2,
    averagePercentage: 88,
    bestPercentage: 100,
  });
});

test('filterTeacherScores filters attempts by class, subject, and student query', () => {
  const byClass = filterTeacherScores(INITIAL_DEMO_SCORES, { classLevel: 10 });
  assert.equal(byClass.length, 1);
  assert.equal(byClass[0].student_name, 'Kavya R.');

  const bySubject = filterTeacherScores(INITIAL_DEMO_SCORES, {
    subject: 'Mathematics',
  });
  assert.equal(bySubject.length, 1);
  assert.equal(bySubject[0].student_name, 'Darshan M.');
});

test('summarizeSurveyResponses starts honestly at zero and updates with real responses', () => {
  const emptyStats = summarizeSurveyResponses([]);
  assert.equal(emptyStats.totalResponses, 0);
  assert.equal(emptyStats.averageRating, null);

  const filledStats = summarizeSurveyResponses([
    { rating: 5, stakeholder_role: 'Headmaster' },
    { rating: 4, stakeholder_role: 'Teacher' },
  ]);
  assert.equal(filledStats.totalResponses, 2);
  assert.equal(filledStats.averageRating, 4.5);
  assert.equal(filledStats.roleCounts.Headmaster, 1);
  assert.equal(filledStats.roleCounts.Teacher, 1);
});

test('form validators reject incomplete inputs and accept valid submissions', () => {
  assert.ok(validateUploadForm({ title: '', content: 'Notes', pdfFile: null }));
  assert.ok(validateUploadForm({ title: 'Chapter 1', content: '', pdfFile: null }));
  assert.ok(
    validateUploadForm({
      title: 'Chapter 1',
      content: '',
      pdfFile: { name: 'notes.docx' },
    })
  );
  assert.equal(
    validateUploadForm({
      title: 'Chapter 1',
      content: 'Summary paragraph',
      pdfFile: null,
    }),
    null
  );

  assert.ok(
    validateSurveySubmission({
      rating: 0,
      stakeholderRole: 'Teacher',
      feedback: 'Helpful',
      challenges: [],
    })
  );
  assert.ok(
    validateSurveySubmission({
      rating: 5,
      stakeholderRole: 'Student',
      feedback: '',
      challenges: [],
    })
  );
  assert.equal(
    validateSurveySubmission({
      rating: 5,
      stakeholderRole: 'Headmaster',
      feedback: 'Easy to use on our school lab PCs.',
      challenges: ['Limited internet bandwidth'],
    }),
    null
  );
});

test('canDeleteResource allows teachers to delete only their own uploaded resources', () => {
  const teacherA = { id: 'demo-teacher-01', role: 'teacher', name: 'Smt. Lakshmi Narayan' };
  const teacherB = { id: 'teacher-02', role: 'teacher', name: 'Sri Ramesh Naik' };
  const student = { id: 'demo-student-01', role: 'student', name: 'Arjun Gowda' };

  const builtIn = INITIAL_RESOURCES[0];
  const ownUpload = {
    id: 'res-123',
    uploadedById: 'demo-teacher-01',
    attribution: 'Smt. Lakshmi Narayan, Govt. High School, Mysuru',
  };
  const legacyOwnUpload = {
    id: 'res-legacy',
    attribution: 'Smt. Lakshmi Narayan, Govt. High School, Mysuru',
  };

  assert.equal(canDeleteResource(builtIn, teacherA), false);
  assert.equal(canDeleteResource(ownUpload, student), false);
  assert.equal(canDeleteResource(ownUpload, teacherB), false);
  assert.equal(canDeleteResource(ownUpload, teacherA), true);
  assert.equal(canDeleteResource(legacyOwnUpload, teacherA), true);
  assert.equal(canDeleteResource(legacyOwnUpload, teacherB), false);
});

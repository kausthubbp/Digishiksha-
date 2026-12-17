// Pure, testable logic for DigiShiksha filtering, scoring, summaries, and validation

export function filterResources(resources, filters) {
  const {
    search = '',
    classLevel = 'all',
    language = 'all',
    subject = 'all',
    type = 'all',
  } = filters || {};

  const query = search.trim().toLowerCase();

  return (resources || []).filter((item) => {
    if (classLevel !== 'all' && Number(item.classLevel) !== Number(classLevel)) {
      return false;
    }
    if (language !== 'all' && item.language !== language) {
      return false;
    }
    if (subject !== 'all' && item.subject !== subject) {
      return false;
    }
    if (type !== 'all' && item.type !== type) {
      return false;
    }
    if (query) {
      const haystack = `${item.title} ${item.subject} ${item.attribution || ''} ${item.excerpt || ''}`.toLowerCase();
      if (!haystack.includes(query)) {
        return false;
      }
    }
    return true;
  });
}

export function calculateQuizResult(questions, selectedIndices) {
  const total = Array.isArray(questions) ? questions.length : 0;
  if (total === 0) {
    return { score: 0, total: 0, percentage: 0, status: 'No Questions' };
  }

  let score = 0;
  for (let i = 0; i < total; i += 1) {
    if (selectedIndices[i] === questions[i].correctIndex) {
      score += 1;
    }
  }

  const percentage = Math.round((score / total) * 100);
  let status = 'Keep Practising';
  if (percentage >= 80) {
    status = 'Excellent';
  } else if (percentage >= 60) {
    status = 'Good Progress';
  }

  return { score, total, percentage, status };
}

export function summarizeStudentScores(attempts) {
  const list = Array.isArray(attempts) ? attempts : [];
  if (list.length === 0) {
    return {
      totalQuizzes: 0,
      averagePercentage: 0,
      bestPercentage: 0,
    };
  }

  const percentages = list.map((a) =>
    a.total > 0 ? Math.round((a.score / a.total) * 100) : 0
  );
  const sum = percentages.reduce((acc, p) => acc + p, 0);

  return {
    totalQuizzes: list.length,
    averagePercentage: Math.round(sum / list.length),
    bestPercentage: Math.max(...percentages),
  };
}

export function filterTeacherScores(attempts, filters) {
  const { classLevel = 'all', subject = 'all', studentQuery = '' } = filters || {};
  const q = studentQuery.trim().toLowerCase();

  return (attempts || []).filter((attempt) => {
    if (classLevel !== 'all' && Number(attempt.student_class) !== Number(classLevel)) {
      return false;
    }
    if (subject !== 'all' && attempt.subject !== subject) {
      return false;
    }
    if (q) {
      const target = `${attempt.student_name} ${attempt.chapter_title}`.toLowerCase();
      if (!target.includes(q)) {
        return false;
      }
    }
    return true;
  });
}

export function summarizeSurveyResponses(responses) {
  const list = Array.isArray(responses) ? responses : [];
  if (list.length === 0) {
    return {
      totalResponses: 0,
      averageRating: null,
      roleCounts: { Student: 0, Teacher: 0, Headmaster: 0 },
    };
  }

  const sum = list.reduce((acc, item) => acc + Number(item.rating || 0), 0);
  const roleCounts = { Student: 0, Teacher: 0, Headmaster: 0 };
  for (const item of list) {
    if (roleCounts[item.stakeholder_role] !== undefined) {
      roleCounts[item.stakeholder_role] += 1;
    }
  }

  return {
    totalResponses: list.length,
    averageRating: Number((sum / list.length).toFixed(1)),
    roleCounts,
  };
}

export function validateUploadForm({ title, content, pdfFile }) {
  if (!title || !title.trim()) {
    return 'Please enter a chapter or notes title.';
  }
  const hasSummary = Boolean(content && content.trim().length > 0);
  const hasPdf = Boolean(pdfFile);
  if (!hasSummary && !hasPdf) {
    return 'Upload a PDF file or paste a chapter summary to publish.';
  }
  if (pdfFile && pdfFile.name && !pdfFile.name.toLowerCase().endsWith('.pdf')) {
    return 'Only .pdf files are supported for teacher note uploads.';
  }
  return null;
}

export function validateSurveySubmission({ rating, stakeholderRole, feedback, challenges }) {
  if (!rating || rating < 1 || rating > 5) {
    return 'Please choose a usability rating from 1 to 5 stars.';
  }
  if (!stakeholderRole) {
    return 'Please select your role (Student, Teacher, or Headmaster).';
  }
  const hasFeedback = Boolean(feedback && feedback.trim().length > 0);
  const hasChallenges = Array.isArray(challenges) && challenges.length > 0;
  if (!hasFeedback && !hasChallenges) {
    return 'Please select at least one access challenge or write brief feedback.';
  }
  return null;
}

export function canDeleteResource(resource, user) {
  if (!resource || !user || user.role !== 'teacher') {
    return false;
  }
  if (resource.uploadedById) {
    return resource.uploadedById === user.id;
  }
  // Support legacy teacher uploads saved before uploadedById was recorded
  if (typeof resource.id === 'string' && resource.id.startsWith('res-')) {
    return Boolean(
      user.name &&
        typeof resource.attribution === 'string' &&
        resource.attribution.startsWith(user.name)
    );
  }
  return false;
}


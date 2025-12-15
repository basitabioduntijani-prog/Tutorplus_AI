// src/utils/progressUtils.js

// Key used in localStorage
const STORAGE_KEY = "tutorplus_progress";

/**
 * Load progress from localStorage.
 * Structure:
 * {
 *   subjectId: {
 *     language: {
 *       lessonId: true | false
 *     }
 *   }
 * }
 */
export function loadProgress() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return {};
  try {
    return JSON.parse(stored);
  } catch (e) {
    console.error("Failed to parse progress data:", e);
    return {};
  }
}

/**
 * Save progress to localStorage
 * @param {object} data - updated progress object
 */
export function saveProgress(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error("Failed to save progress data:", e);
  }
}

/**
 * Mark a lesson as completed or toggle completion
 * @param {object} currentProgress - current progress object
 * @param {string} subjectId - subject key
 * @param {string} language - selected language
 * @param {string} lessonId - lesson key
 * @returns {object} updated progress object
 */
export function toggleLessonProgress(currentProgress, subjectId, language, lessonId) {
  const updated = { ...currentProgress };

  if (!updated[subjectId]) updated[subjectId] = {};
  if (!updated[subjectId][language]) updated[subjectId][language] = {};

  updated[subjectId][language][lessonId] =
    !updated[subjectId][language][lessonId]; // toggle true/false

  saveProgress(updated);
  return updated;
}

/**
 * Get completion percentage for a subject in a language
 * @param {object} currentProgress
 * @param {string} subjectId
 * @param {string} language
 * @param {array} lessons - list of lessons for that subject+language
 * @returns {number} 0-100
 */
export function getCompletionPercentage(currentProgress, subjectId, language, lessons) {
  const lessonStatus = currentProgress?.[subjectId]?.[language] || {};
  const total = lessons.length;
  if (total === 0) return 0;

  const completed = Object.values(lessonStatus).filter(Boolean).length;
  return Math.round((completed / total) * 100);
}

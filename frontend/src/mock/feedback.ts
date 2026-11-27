import type { Feedback } from '../types'

export const mockFeedback: Feedback[] = [
  { id: 1, lectureId: 1, studentId: 2, rating: 5, comment: 'Explains difficult ideas with great clarity. The live coding sessions were very helpful.', createdAt: '2026-10-24' },
  { id: 2, lectureId: 1, studentId: 3, rating: 5, comment: 'Well structured course. The problem sets match the lectures.', createdAt: '2026-10-22' },
  { id: 3, lectureId: 1, studentId: 4, rating: 4, comment: 'Great lectures. The pace was a bit fast in week 4.', createdAt: '2026-10-18' },
  { id: 4, lectureId: 1, studentId: 5, rating: 3, comment: 'Good content, but I would like more examples.', createdAt: '2026-10-15' },
  { id: 5, lectureId: 2, studentId: 2, rating: 4, comment: '', createdAt: '2026-10-20' },
  { id: 6, lectureId: 3, studentId: 1, rating: 5, comment: 'Clear and well paced.', createdAt: '2026-10-14' },
  { id: 7, lectureId: 5, studentId: 1, rating: 4, comment: '', createdAt: '2026-10-12' },
]

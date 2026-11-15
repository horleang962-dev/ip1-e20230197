export interface FeedbackComment {
  id: number
  stars: number
  text: string
  date: string
}

// fake data for Check 1: it will be replaced by the API later
// count of ratings per star (5 to 1)
export const distribution: Record<number, number> = { 5: 34, 4: 6, 3: 2, 2: 0, 1: 0 }

// comments never include a student name or id (anonymous)
export const comments: FeedbackComment[] = [
  { id: 1, stars: 5, text: 'Explains difficult ideas with great clarity. The live coding sessions were very helpful.', date: 'Oct 24, 2024' },
  { id: 2, stars: 5, text: 'Well structured course. The problem sets are challenging but match the lectures.', date: 'Oct 22, 2024' },
  { id: 3, stars: 4, text: 'Great lectures. The pace was a bit fast in week 4, but the recordings helped.', date: 'Oct 18, 2024' },
  { id: 4, stars: 3, text: 'Good content, but I would like more examples before each assignment.', date: 'Oct 15, 2024' },
]

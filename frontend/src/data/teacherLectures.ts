export interface TeacherLecture {
  id: number
  title: string
  average: number
  feedbacks: number
}

// fake data for Check 1: it will be replaced by the API later
export const teacherLectures: TeacherLecture[] = [
  { id: 1, title: 'CS106A: Programming Methodology', average: 4.8, feedbacks: 42 },
  { id: 2, title: 'CS107: Computer Organization & Systems', average: 4.6, feedbacks: 35 },
  { id: 3, title: 'CS110: Principles of Computer Systems', average: 4.5, feedbacks: 28 },
  { id: 4, title: 'CS221: Artificial Intelligence', average: 4.3, feedbacks: 59 },
]

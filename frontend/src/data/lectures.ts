export interface Lecture {
  id: number
  title: string
  teacher: string
  category: string
  term: string
  rated: boolean
}

// fake data for Check 1: it will be replaced by the API later
export const lectures: Lecture[] = [
  { id: 1, title: 'CS106A: Programming Methodology', teacher: 'Prof. Mehran Sahami', category: 'Computer Science', term: 'Fall 2024', rated: false },
  { id: 2, title: 'MATH 51: Linear Algebra & Multivariable Calculus', teacher: 'Dr. Robert Harrison', category: 'Mathematics', term: 'Fall 2024', rated: true },
  { id: 3, title: 'PHYS 41: Mechanics & Special Relativity', teacher: 'Prof. Leonard Susskind', category: 'Physics', term: 'Fall 2024', rated: false },
  { id: 4, title: 'CS107: Computer Organization & Systems', teacher: 'Dr. Cynthia Lee', category: 'Computer Science', term: 'Fall 2024', rated: false },
  { id: 5, title: 'STATS 116: Theory of Probability', teacher: 'Prof. Susan Holmes', category: 'Mathematics', term: 'Fall 2024', rated: true },
  { id: 6, title: 'ENGR 14: Applied Mechanics', teacher: 'Prof. Brad Osgood', category: 'Engineering', term: 'Fall 2024', rated: false },
]

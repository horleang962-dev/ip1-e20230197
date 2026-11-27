import type { Lecture } from '../types'

export const mockLectures: Lecture[] = [
  { id: 1, title: 'CS106A: Programming Methodology', teacher: 'Prof. Sarah Jenkins', teacherId: 1, category: 'Computer Science', term: 'Fall 2024' },
  { id: 2, title: 'CS107: Computer Organization & Systems', teacher: 'Prof. Sarah Jenkins', teacherId: 1, category: 'Computer Science', term: 'Fall 2024' },
  { id: 3, title: 'MATH 51: Linear Algebra & Multivariable Calculus', teacher: 'Dr. Robert Harrison', teacherId: 2, category: 'Mathematics', term: 'Fall 2024' },
  { id: 4, title: 'PHYS 41: Mechanics & Special Relativity', teacher: 'Prof. Leonard Susskind', teacherId: 3, category: 'Physics', term: 'Fall 2024' },
  { id: 5, title: 'STATS 116: Theory of Probability', teacher: 'Prof. Susan Holmes', teacherId: 4, category: 'Mathematics', term: 'Fall 2024' },
  { id: 6, title: 'ENGR 14: Applied Mechanics', teacher: 'Prof. Brad Osgood', teacherId: 5, category: 'Engineering', term: 'Fall 2024' },
]

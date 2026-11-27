export interface Lecture {
  id: number
  title: string
  teacher: string
  teacherId: number
  category: string
  term: string
}

export interface Feedback {
  id: number
  lectureId: number
  studentId: number
  rating: number
  comment: string
  createdAt: string
}

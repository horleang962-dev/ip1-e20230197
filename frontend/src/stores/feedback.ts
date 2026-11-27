import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { Feedback } from '../types'
import { mockFeedback } from '../mock/feedback'

export const useFeedbackStore = defineStore('feedback', () => {
  const items = ref<Feedback[]>(mockFeedback.map((f) => ({ ...f })))

  function forLecture(lectureId: number) {
    return items.value.filter((f) => f.lectureId === lectureId)
  }

  function hasRated(lectureId: number, studentId: number) {
    return items.value.some((f) => f.lectureId === lectureId && f.studentId === studentId)
  }

  // returns false when this student already rated this lecture
  function add(lectureId: number, studentId: number, rating: number, comment: string) {
    if (hasRated(lectureId, studentId)) return false
    const id = Math.max(0, ...items.value.map((f) => f.id)) + 1
    const createdAt = new Date().toISOString().slice(0, 10)
    items.value.push({ id, lectureId, studentId, rating, comment, createdAt })
    return true
  }

  function stats(lectureId: number) {
    const list = forLecture(lectureId)
    const distribution: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }
    for (const f of list) distribution[f.rating] = (distribution[f.rating] ?? 0) + 1
    const total = list.length
    const average = total === 0 ? 0 : list.reduce((sum, f) => sum + f.rating, 0) / total
    return { total, average, distribution }
  }

  function removeForLecture(lectureId: number) {
    items.value = items.value.filter((f) => f.lectureId !== lectureId)
  }
  return { items, forLecture, hasRated, add, stats, removeForLecture }
})

import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { Lecture } from '../types'
import { mockLectures } from '../mock/lectures'

export const useLecturesStore = defineStore('lectures', () => {
  const lectures = ref<Lecture[]>(mockLectures.map((l) => ({ ...l })))

  function byId(id: number) {
    return lectures.value.find((l) => l.id === id)
  }

  function add(title: string, teacherId: number, teacher: string) {
    const id = Math.max(0, ...lectures.value.map((l) => l.id)) + 1
    lectures.value.push({ id, title, teacher, teacherId, category: 'General', term: 'Fall 2024' })
  }

  function rename(id: number, title: string) {
    const found = byId(id)
    if (found) found.title = title
  }

  function remove(id: number) {
    lectures.value = lectures.value.filter((l) => l.id !== id)
  }

  return { lectures, byId, add, rename, remove }
})

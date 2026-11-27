import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useFeedbackStore } from '../stores/feedback'

describe('feedback store', () => {
  beforeEach(() => setActivePinia(createPinia()))

  it('lets a student rate a lecture only once', () => {
    const store = useFeedbackStore()
    expect(store.add(1, 1, 4, 'Good')).toBe(true)
    expect(store.add(1, 1, 5, 'Again')).toBe(false)
    expect(store.hasRated(1, 1)).toBe(true)
  })

  it('computes the average and the star distribution', () => {
    const store = useFeedbackStore()
    const s = store.stats(1)
    expect(s.total).toBe(4)
    expect(s.average).toBe(4.25)
    expect(s.distribution[5]).toBe(2)
  })
})

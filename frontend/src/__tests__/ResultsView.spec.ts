import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import ResultsView from '../views/ResultsView.vue'

describe('ResultsView', () => {
  it('shows the average, total and anonymous comments', async () => {
    const router = createRouter({
      history: createMemoryHistory(),
      routes: [
        { path: '/teacher/lectures/:id/results', component: ResultsView },
        { path: '/teacher/lectures', component: { render: () => null } },
      ],
    })
    router.push('/teacher/lectures/1/results')
    await router.isReady()

    const wrapper = mount(ResultsView, {
      global: { plugins: [router], stubs: { AppNav: true } },
    })

    expect(wrapper.text()).toContain('4.8')
    expect(wrapper.text()).toContain('42')
    expect(wrapper.findAll('.bar-row')).toHaveLength(5)
    expect(wrapper.findAll('.comment').length).toBeGreaterThan(0)
    expect(wrapper.text()).toContain('Anonymous Student')
  })
})

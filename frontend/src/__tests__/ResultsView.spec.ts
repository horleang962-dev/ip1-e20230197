import { describe, it, expect } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { createRouter, createMemoryHistory } from 'vue-router'
import ResultsView from '../views/ResultsView.vue'

describe('ResultsView', () => {
  it('shows the average, total and anonymous comments', async () => {
    const router = createRouter({
      history: createMemoryHistory(),
      routes: [{ path: '/teacher/lectures/:id/results', component: ResultsView }],
    })
    router.push('/teacher/lectures/1/results')
    await router.isReady()

    const wrapper = mount(ResultsView, {
      global: {
        plugins: [createPinia(), router],
        stubs: { AppNav: true },
      },
    })
    await flushPromises()

    expect(wrapper.text()).toContain('4.3')
    expect(wrapper.findAll('.bar-row')).toHaveLength(5)
    expect(wrapper.findAll('.comment')).toHaveLength(4)
    expect(wrapper.text()).toContain('Anonymous Student')
  })
})

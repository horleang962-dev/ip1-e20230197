import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { createRouter, createMemoryHistory } from 'vue-router'
import RateView from '../views/RateView.vue'
import { useFeedbackStore } from '../stores/feedback'

describe('RateView', () => {
  it('needs a rating, then saves the feedback in the store', async () => {
    const pinia = createPinia()
    setActivePinia(pinia)
    const router = createRouter({
      history: createMemoryHistory(),
      routes: [
        { path: '/lectures/:id/rate', component: RateView },
        { path: '/lectures', component: { render: () => null } },
      ],
    })
    router.push('/lectures/1/rate')
    await router.isReady()

    const wrapper = mount(RateView, {
      global: { plugins: [router, pinia], stubs: { AppNav: true } },
    })

    await wrapper.find('form').trigger('submit')
    expect(wrapper.text()).toContain('Please choose a rating')

    await wrapper.findAll('.star')[3]!.trigger('click')
    expect(wrapper.text()).toContain('4 / 5')

    await wrapper.find('form').trigger('submit')
    expect(useFeedbackStore().hasRated(1, 1)).toBe(true)
  })
})

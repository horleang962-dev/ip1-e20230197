import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import RateView from '../views/RateView.vue'

describe('RateView', () => {
  it('needs a rating before submitting', async () => {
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
      global: { plugins: [router], stubs: { AppNav: true } },
    })

    await wrapper.find('form').trigger('submit')
    expect(wrapper.text()).toContain('Please choose a rating')

    await wrapper.findAll('.star')[3]!.trigger('click')
    expect(wrapper.text()).toContain('4 / 5')
  })
})

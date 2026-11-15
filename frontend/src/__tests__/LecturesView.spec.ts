import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import LecturesView from '../views/LecturesView.vue'

describe('LecturesView', () => {
  it('filters lectures by the search text', async () => {
    const wrapper = mount(LecturesView, {
      global: { stubs: { RouterLink: true, AppNav: true } },
    })
    expect(wrapper.findAll('.card')).toHaveLength(6)
    await wrapper.find('input[type="search"]').setValue('probability')
    expect(wrapper.findAll('.card')).toHaveLength(1)
  })
})

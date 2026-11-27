import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import MyLecturesView from '../views/MyLecturesView.vue'

function mountView() {
  return mount(MyLecturesView, {
    global: {
      plugins: [createPinia()],
      stubs: { RouterLink: true, AppNav: true },
    },
  })
}

describe('MyLecturesView', () => {
  it('shows only the current teacher lectures', () => {
    const wrapper = mountView()
    expect(wrapper.findAll('tbody tr')).toHaveLength(2)
  })

  it('adds a lecture from the form', async () => {
    const wrapper = mountView()
    await wrapper.find('.add-btn').trigger('click')
    await wrapper.find('input[type="text"]').setValue('CS161: Algorithms')
    await wrapper.find('form').trigger('submit')
    expect(wrapper.findAll('tbody tr')).toHaveLength(3)
    expect(wrapper.text()).toContain('CS161: Algorithms')
  })

  it('requires a title', async () => {
    const wrapper = mountView()
    await wrapper.find('.add-btn').trigger('click')
    await wrapper.find('form').trigger('submit')
    expect(wrapper.text()).toContain('Title is required')
    expect(wrapper.findAll('tbody tr')).toHaveLength(2)
  })
})

import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import MyLecturesView from '../views/MyLecturesView.vue'

function mountView() {
  return mount(MyLecturesView, { global: { stubs: { RouterLink: true, AppNav: true } } })
}

describe('MyLecturesView', () => {
  it('adds a lecture from the form', async () => {
    const wrapper = mountView()
    expect(wrapper.findAll('tbody tr')).toHaveLength(4)
    await wrapper.find('.add-btn').trigger('click')
    await wrapper.find('.modal input').setValue('CS161: Algorithms')
    await wrapper.find('.modal form').trigger('submit')
    expect(wrapper.findAll('tbody tr')).toHaveLength(5)
    expect(wrapper.text()).toContain('CS161: Algorithms')
  })

  it('requires a title', async () => {
    const wrapper = mountView()
    await wrapper.find('.add-btn').trigger('click')
    await wrapper.find('.modal form').trigger('submit')
    expect(wrapper.text()).toContain('Title is required')
    expect(wrapper.findAll('tbody tr')).toHaveLength(4)
  })
})

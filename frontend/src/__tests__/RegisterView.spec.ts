import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import RegisterView from '../views/RegisterView.vue'

describe('RegisterView', () => {
  it('shows an error when the password is too short', async () => {
    const wrapper = mount(RegisterView, { global: { stubs: { RouterLink: true } } })
    await wrapper.find('input[type="text"]').setValue('Alex')
    await wrapper.find('input[type="email"]').setValue('alex@university.edu')
    await wrapper.find('input[type="password"]').setValue('123')
    await wrapper.find('form').trigger('submit')
    expect(wrapper.text()).toContain('at least 6 characters')
  })
})

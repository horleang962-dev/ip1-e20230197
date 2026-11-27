import { describe, it, expect } from 'vitest'
import router from '../router'

describe('router', () => {
  it('resolves an unknown path to the 404 page', () => {
    expect(router.resolve('/nope').name).toBe('not-found')
  })

  it('passes the id param on the rate route', () => {
    expect(router.resolve('/lectures/3/rate').params.id).toBe('3')
  })
})

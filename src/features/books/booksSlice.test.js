import { describe, expect, it } from 'vitest'
import reducer, { fetchBooks, selectTotalPages, setPage, setPageSize, setQuery } from './booksSlice'
import { DEFAULT_PAGE_SIZE } from '@/utils/constants'

const initial = reducer(undefined, { type: 'init' })

describe('booksSlice', () => {
  it('a new query goes back to page 1, and an empty one clears the results', () => {
    let state = { ...initial, query: 'dune', page: 4, items: [{ id: '1' }], totalItems: 50, status: 'succeeded' }

    state = reducer(state, setQuery('foundation'))
    expect(state).toMatchObject({ query: 'foundation', page: 1 })

    state = reducer(state, setQuery('   '))
    expect(state).toMatchObject({ page: 1, items: [], totalItems: 0, status: 'idle', error: null })
  })

  it('keeps the page within the 1,000 results Google will return', () => {
    // 10 per page: the last reachable page is 100.
    expect(reducer(initial, setPage(500)).page).toBe(100)
    expect(reducer(initial, setPage(0)).page).toBe(1)
    expect(reducer(initial, setPage(2.7)).page).toBe(2)

    const state = { books: { ...initial, totalItems: 5000, pageSize: 20 } }
    expect(selectTotalPages(state)).toBe(50)
  })

  it('only accepts listed page sizes and goes back to page 1', () => {
    const onPage3 = { ...initial, page: 3 }
    expect(reducer(onPage3, setPageSize(20))).toMatchObject({ pageSize: 20, page: 1 })
    expect(reducer(onPage3, setPageSize(7)).pageSize).toBe(DEFAULT_PAGE_SIZE)
  })

  it('ignores the answer to an older search once a newer one has started', () => {
    let state = reducer(initial, fetchBooks.pending('old'))
    state = reducer(state, fetchBooks.pending('new'))

    const oldResult = { items: [{ id: 'stale' }], totalItems: 1 }
    state = reducer(state, fetchBooks.fulfilled(oldResult, 'old'))
    expect(state).toMatchObject({ status: 'loading', items: [] })

    const newResult = { items: [{ id: 'fresh' }], totalItems: 1 }
    state = reducer(state, fetchBooks.fulfilled(newResult, 'new'))
    expect(state).toMatchObject({ status: 'succeeded', items: [{ id: 'fresh' }] })
  })
})

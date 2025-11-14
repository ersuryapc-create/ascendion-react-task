import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, test, expect, vi } from 'vitest'
import { BookList } from './BookList'
import type { Book } from '../types'
import placeholder from '../assets/book-placeholder.svg'

describe('BookList', () => {
  const mockBooks: Book[] = [
    {
      id: '1',
      title: 'Book 1',
      description: 'Description 1',
      imageUrl: null,
    },
    {
      id: '2',
      title: 'Book 2',
      description: 'Description 2',
      imageUrl: 'https://example.com/image.jpg',
    },
  ]

  test('renders list of books', () => {
    const onAddNew = vi.fn()
    render(<BookList books={mockBooks} onAddNew={onAddNew} />)

    expect(screen.getByText('Book 1')).toBeInTheDocument()
    expect(screen.getByText('Book 2')).toBeInTheDocument()
    expect(screen.getByText('Description 1')).toBeInTheDocument()
    expect(screen.getByText('Description 2')).toBeInTheDocument()
  })

  test('calls onAddNew when add button is clicked', async () => {
    const user = userEvent.setup()
    const onAddNew = vi.fn()
    render(<BookList books={mockBooks} onAddNew={onAddNew} />)

    const addButton = screen.getByRole('button', { name: /add new book/i })
    await user.click(addButton)

    expect(onAddNew).toHaveBeenCalledTimes(1)
  })

  test('displays empty state when no books', () => {
    const onAddNew = vi.fn()
    render(<BookList books={[]} onAddNew={onAddNew} />)

    expect(
      screen.getByText(/no books in the list/i)
    ).toBeInTheDocument()
  })

  test('uses custom title when provided', () => {
    const onAddNew = vi.fn()
    render(<BookList books={mockBooks} onAddNew={onAddNew} title="My Books" />)

    expect(screen.getByText('My Books')).toBeInTheDocument()
  })

  test('uses default title when not provided', () => {
    const onAddNew = vi.fn()
    render(<BookList books={mockBooks} onAddNew={onAddNew} />)

    expect(screen.getByText('Books')).toBeInTheDocument()
  })

  test('has proper accessibility attributes', () => {
    const onAddNew = vi.fn()
    render(<BookList books={mockBooks} onAddNew={onAddNew} />)

    const section = screen.getByRole('region')
    expect(section).toHaveAttribute('aria-labelledby')

    const list = screen.getByRole('list')
    expect(list).toHaveAttribute('aria-label', '2 books')
    expect(list).toHaveAttribute('aria-live', 'polite')
  })

  test('displays singular form for single book', () => {
    const onAddNew = vi.fn()
    render(<BookList books={[mockBooks[0]]} onAddNew={onAddNew} />)

    const list = screen.getByRole('list')
    expect(list).toHaveAttribute('aria-label', '1 book')
  })
})


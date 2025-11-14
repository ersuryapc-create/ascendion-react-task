import { useMemo, useState, useCallback } from 'react'
import { BookList } from './components/BookList'
import type { Book } from './types'

function uuid() {
  if ('crypto' in globalThis && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return Math.random().toString(36).slice(2)
}

const seedBooks: Book[] = [
  {
    id: uuid(),
    title: 'Clean Code',
    description: 'A Handbook of Agile Software Craftsmanship by Robert C. Martin.',
    imageUrl: null,
  },
  {
    id: uuid(),
    title: 'The Pragmatic Programmer',
    description: 'Your journey to mastery with practical tips and timeless advice.',
    imageUrl: 'https://images.unsplash.com/photo-1524578271248-1e485a3b9f0d?auto=format&fit=crop&w=128&q=60',
  },
  {
    id: uuid(),
    title: 'Refactoring',
    description: 'Improving the design of existing code by Martin Fowler.',
    imageUrl: null,
  },
  {
    id: uuid(),
    title: 'Design Patterns',
    description: 'Elements of Reusable Object-Oriented Software.',
    imageUrl: 'https://invalid-url-that-will-fail.com/image.jpg', // Intentionally invalid to test error handling
  },
]

export default function App() {
  const [books, setBooks] = useState<Book[]>(seedBooks)

  const nextTitle = useMemo(() => {
    const count = books.length + 1
    return `New Book ${count}`
  }, [books.length])

  const handleAddNew = useCallback(() => {
    const newBook: Book = {
      id: uuid(),
      title: nextTitle,
      description: 'This is a newly added book. Use the toggle to hide/show this description.',
      imageUrl: null,
    }
    setBooks((prev) => [newBook, ...prev])
  }, [nextTitle])

  return (
    <div className="app-shell">
      <div className="app-header">
        <h1>Book List Demo</h1>
      </div>
      <BookList books={books} onAddNew={handleAddNew} />
    </div>
  )
}
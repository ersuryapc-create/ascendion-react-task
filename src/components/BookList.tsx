import { useId, useCallback } from 'react'
import styles from './BookList.module.css'
import type { Book } from '../types'
import { BookItem } from './BookItem'
import placeholder from '../assets/book-placeholder.svg'

type Props = {
  books: Book[]
  onAddNew: () => void
  title?: string
}

export function BookList({ books, onAddNew, title = 'Books' }: Props) {
  const titleId = useId()

  const handleAddNew = useCallback(() => {
    onAddNew()
  }, [onAddNew])

  return (
    <section aria-labelledby={titleId}>
      <div className={styles.header}>
        <h2 id={titleId} className={styles.title}>{title}</h2>
        <button
          className="add-btn"
          type="button"
          aria-label="Add new book to the list"
          onClick={handleAddNew}
        >
          + New Book
        </button>
      </div>
      {books.length === 0 ? (
        <div className={styles.empty} role="status" aria-live="polite">
          <p>No books in the list. Click "New Book" to add one.</p>
        </div>
      ) : (
        <div
          className={styles.list}
          role="list"
          aria-label={`${books.length} ${books.length === 1 ? 'book' : 'books'}`}
          aria-live="polite"
        >
          {books.map((b) => (
            <div role="listitem" key={b.id}>
              <BookItem book={b} placeholderImage={placeholder} />
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
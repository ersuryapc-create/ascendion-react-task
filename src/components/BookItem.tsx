import { useId, useState, useCallback } from 'react'
import styles from './BookItem.module.css'
import type { Book } from '../types'

type Props = {
  book: Book
  placeholderImage: string
}

export function BookItem({ book, placeholderImage }: Props) {
  const [show, setShow] = useState(true)
  const [imageError, setImageError] = useState(false)
  const descId = useId()

  const hasImage = Boolean(book.imageUrl) && !imageError
  const imgSrc = hasImage ? (book.imageUrl as string) : placeholderImage
  const altText = hasImage ? `${book.title} cover` : 'Placeholder book icon'

  const handleImageError = useCallback(() => {
    setImageError(true)
  }, [])

  const handleToggle = useCallback(() => {
    setShow((prev) => !prev)
  }, [])

  return (
    <article className={styles.item} aria-labelledby={`title-${book.id}`}>
      <div className={styles.imgWrap}>
        <img
          className={styles.img}
          src={imgSrc}
          alt={altText}
          aria-hidden={!hasImage}
          onError={handleImageError}
          loading="lazy"
        />
        {imageError && book.imageUrl && (
          <span className={styles.errorBadge} aria-label="Image failed to load">
            ⚠
          </span>
        )}
      </div>
      <div className={styles.content}>
        <h3 id={`title-${book.id}`} className={styles.title}>
          {book.title}
        </h3>
        {show && book.description && (
          <p id={descId} className={styles.desc}>
            {book.description}
          </p>
        )}
      </div>
      <div className={styles.actions}>
        <button
          className={styles.toggleBtn}
          type="button"
          aria-expanded={show}
          aria-controls={descId}
          onClick={handleToggle}
          aria-label={show ? 'Hide description' : 'Show description'}
        >
          {show ? 'Hide description' : 'Show description'}
        </button>
      </div>
    </article>
  )
}
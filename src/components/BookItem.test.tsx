import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, test, expect, vi } from 'vitest'
import { BookItem } from './BookItem'
import type { Book } from '../types'
import placeholder from '../assets/book-placeholder.svg'

describe('BookItem', () => {
  const bookWithDescription: Book = {
    id: 'b1',
    title: 'Test Book',
    description: 'Example description',
    imageUrl: null,
  }

  const bookWithoutDescription: Book = {
    id: 'b2',
    title: 'Book Without Description',
    imageUrl: null,
  }

  const bookWithImage: Book = {
    id: 'b3',
    title: 'Book With Image',
    description: 'Has an image',
    imageUrl: 'https://example.com/image.jpg',
  }

  test('toggles description visibility', async () => {
    const user = userEvent.setup()
    render(<BookItem book={bookWithDescription} placeholderImage={placeholder} />)

    // Initially visible
    const initialBtn = screen.getByRole('button', { name: /hide description/i })
    expect(initialBtn).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('Example description')).toBeInTheDocument()

    // Hide description
    await user.click(initialBtn)
    const showBtn = screen.getByRole('button', { name: /show description/i })
    expect(showBtn).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByText('Example description')).not.toBeInTheDocument()

    // Show again
    await user.click(showBtn)
    expect(screen.getByText('Example description')).toBeInTheDocument()
  })

  test('handles missing description gracefully', () => {
    render(<BookItem book={bookWithoutDescription} placeholderImage={placeholder} />)

    expect(screen.getByText('Book Without Description')).toBeInTheDocument()
    // Description paragraph should not be rendered when description is missing
    // The button should still be present but description text should not exist
    const button = screen.getByRole('button')
    expect(button).toBeInTheDocument()
    // Verify no description paragraph is rendered (button text doesn't count)
    const article = screen.getByRole('article')
    const paragraphs = article.querySelectorAll('p')
    expect(paragraphs.length).toBe(0)
  })

  test('displays placeholder image when imageUrl is null', () => {
    render(<BookItem book={bookWithDescription} placeholderImage={placeholder} />)

    const img = screen.getByAltText('Placeholder book icon')
    expect(img).toHaveAttribute('src', placeholder)
    expect(img).toHaveAttribute('aria-hidden', 'true')
  })

  test('displays actual image when imageUrl is provided', () => {
    render(<BookItem book={bookWithImage} placeholderImage={placeholder} />)

    const img = screen.getByAltText('Book With Image cover')
    expect(img).toHaveAttribute('src', 'https://example.com/image.jpg')
    expect(img).toHaveAttribute('aria-hidden', 'false')
  })

  test('handles image loading error and falls back to placeholder', async () => {
    const invalidImageBook: Book = {
      id: 'b4',
      title: 'Book With Invalid Image',
      description: 'Test error handling',
      imageUrl: 'https://invalid-url-that-will-fail.com/image.jpg',
    }

    const { container } = render(<BookItem book={invalidImageBook} placeholderImage={placeholder} />)

    const img = screen.getByAltText('Book With Invalid Image cover') as HTMLImageElement
    
    // Simulate image error by directly calling the error handler
    // We'll use fireEvent for a more reliable test
    const { fireEvent } = await import('@testing-library/react')
    fireEvent.error(img)

    await waitFor(() => {
      const updatedImg = container.querySelector('img')
      expect(updatedImg).toHaveAttribute('src', placeholder)
    })
  })

  test('has proper accessibility attributes', () => {
    render(<BookItem book={bookWithDescription} placeholderImage={placeholder} />)

    const article = screen.getByRole('article')
    expect(article).toHaveAttribute('aria-labelledby', 'title-b1')

    const title = screen.getByRole('heading', { level: 3 })
    expect(title).toHaveAttribute('id', 'title-b1')

    const button = screen.getByRole('button')
    expect(button).toHaveAttribute('aria-expanded', 'true')
    expect(button).toHaveAttribute('aria-controls')
  })
})
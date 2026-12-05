import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Nala } from './Nala'
import type { NalaMood } from './Nala'

const moods: readonly NalaMood[] = ['hello', 'ask', 'think', 'wow', 'proud', 'calm', 'read', 'search', 'oops']

describe('Nala', () => {
  it('draws a pose image for every mood, hidden from assistive technology unless it carries a label', () => {
    for (const mood of moods) {
      const { container, unmount } = render(<Nala mood={mood} size={96} />)
      expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
      expect(container.querySelector('image')).toHaveAttribute('href')
      unmount()
    }
    render(<Nala mood="proud" label="Nala bangga" />)
    expect(screen.getByRole('img', { name: 'Nala bangga' })).toBeInTheDocument()
  })

  it('shows a distinct pose per mood', () => {
    const hrefOf = (mood: NalaMood) => render(<Nala mood={mood} />).container.querySelector('image')?.getAttribute('href')
    expect(new Set(moods.map(hrefOf)).size).toBe(moods.length)
  })

  it('crops to the head with a tighter view box', () => {
    const full = render(<Nala mood="hello" size={156} />).container.querySelector('svg')?.getAttribute('viewBox')
    const cropped = render(<Nala mood="hello" size={156} head />).container.querySelector('svg')?.getAttribute('viewBox')
    expect(cropped).not.toBe(full)
  })

  it('has no motion unless asked to animate', () => {
    expect(render(<Nala mood="hello" />).container.querySelector('[class*="animate-"]')).toBeNull()
    expect(render(<Nala mood="hello" animate />).container.querySelector('[class*="animate-"]')).not.toBeNull()
  })
})

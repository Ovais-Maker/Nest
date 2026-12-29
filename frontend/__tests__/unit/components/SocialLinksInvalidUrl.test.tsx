import { render, screen } from '@testing-library/react'
import React from 'react'
import { FaGlobe } from 'react-icons/fa'
import '@testing-library/jest-dom'
import { getSocialIcon } from 'utils/urlIconMappings'
import { handleSocialUrls } from 'utils/utility'
import Card from 'components/Card'
import Metadata from 'components/cards/Metadata'

jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ children, href, ...props }: React.ComponentProps<'a'>) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}))

describe('Social links with invalid or non-standard URLs', () => {
  it('getSocialIcon falls back to FaGlobe for unparseable URLs instead of throwing', () => {
    expect(getSocialIcon('not a url')).toBe(FaGlobe)
    expect(getSocialIcon('')).toBe(FaGlobe)
    expect(getSocialIcon('https://example.com:badport')).toBe(FaGlobe)
  })

  it('Card renders handleSocialUrls output without crashing when a URL is invalid', () => {
    const social = handleSocialUrls(['https://github.com/OWASP', 'not a url'])

    expect(() =>
      render(
        <Card
          button={{ label: 'View', onclick: jest.fn() }}
          cardKey="test-card"
          social={social}
          summary="Summary"
          title="Test Chapter"
          url="https://owasp.org"
        />
      )
    ).not.toThrow()
  })

  it('Metadata renders socialLinks without crashing when a URL cannot be parsed by URL()', () => {
    const socialLinks = ['https://example.com:badport', 'https://github.com/OWASP']

    render(<Metadata socialLinks={socialLinks} showSocialLinks={true} />)

    expect(screen.getByText('Social Links')).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Link to https://example.com:badport' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Link to https://github.com/OWASP' })
    ).toBeInTheDocument()
  })
})

import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { Burger } from './Burger';

const pages = [
  { id: 'home', slug: '' },
  { id: 'about', slug: 'about' },
  { id: 'works', slug: 'works' },
];

function renderHrefs(element: React.ReactElement): string[] {
  const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
  try {
    return [...renderToStaticMarkup(element).matchAll(/href="([^"]*)"/g)].map(match => match[1]);
  } finally {
    consoleError.mockRestore();
  }
}

describe('Burger links', () => {
  it('renders page and internal links with a trailing slash', () => {
    const hrefs = renderHrefs(
      <Burger
        pages={pages}
        settings={{
          link: [
            { link: { type: 'page', value: 'home', target: 'self' }, label: 'Home' },
            { link: { type: 'page', value: 'about', target: 'self' }, label: 'About' },
            { link: { type: 'page', value: 'works', target: 'self', anchor: 'latest' }, label: 'Latest' },
            { link: { type: 'url', value: '/contact', target: 'self' }, label: 'Contact' },
            { link: { type: 'url', value: 'https://example.com/shop', target: 'blank' }, label: 'Shop' },
            { link: { type: 'anchor', value: 'footer', target: 'self' }, label: 'Footer' },
            { link: { type: 'url', value: '/files/cv.pdf', target: 'self' }, label: 'CV' },
          ],
        }}
      />,
    );
    expect(hrefs).toEqual(expect.arrayContaining([
      '/',
      '/about/',
      '/works/#latest',
      '/contact/',
      'https://example.com/shop',
      '#footer',
      '/files/cv.pdf',
    ]));
    expect(hrefs).not.toContain('/about');
    expect(hrefs).not.toContain('/contact');
  });
});

import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { BigNames } from './BigNames';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
HTMLCanvasElement.prototype.getContext = () => null;

const content = [
  { title: 'Alpha', description: 'About alpha' },
  { title: 'Beta', description: '' },
  { title: 'Gamma', description: 'About gamma' },
];

describe('BigNames', () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    vi.useRealTimers();
    act(() => root.unmount());
    container.remove();
  });

  const title = (text: string) => Array.from(container.querySelectorAll('span'))
    .find((el) => el.textContent === text) as HTMLSpanElement;

  const wrapper = () => container.querySelector('[class*="-wrapper"]') as HTMLDivElement;

  const setLine = (el: Element, rect: DOMRect) => {
    el.getClientRects = () => [rect] as unknown as DOMRectList;
  };

  const render = (props: Partial<Parameters<typeof BigNames>[0]> = {}) => {
    act(() => {
      root.render(<BigNames content={content} settings={{ separator: ',' }} {...props} />);
    });
    content.forEach((item, index) => setLine(title(item.title), new DOMRect(index * 200, 0, 150, 40)));
  };

  const moveTo = (x: number, y: number) => act(() => {
    wrapper().dispatchEvent(new MouseEvent('mousemove', { bubbles: true, clientX: x, clientY: y }));
  });

  const hover = (el: Element) => {
    const rect = el.getClientRects()[0];
    moveTo(rect.left + rect.width / 2, rect.top + rect.height / 2);
  };

  const leave = () => act(() => {
    wrapper().dispatchEvent(new MouseEvent('mouseout', { bubbles: true, relatedTarget: document.body }));
  });

  it('renders titles with separators between them only', () => {
    render();
    expect(container.querySelector('[class*="-wrapper"]')?.textContent).toBe('Alpha,Beta,Gamma');
  });

  const popupText = () => document.querySelector('[role="tooltip"]')?.textContent ?? null;

  const wait = (ms: number) => act(() => {
    vi.advanceTimersByTime(ms);
  });

  it('shows the description of the hovered entry and hides it 400ms after leave', () => {
    vi.useFakeTimers();
    render();
    expect(document.querySelector('[role="tooltip"]')).toBeNull();

    hover(title('Gamma'));
    const popup = document.querySelector('[role="tooltip"]');
    expect(popup?.textContent).toBe('About gamma');
    expect(title('Gamma').getAttribute('aria-describedby')).toBe(popup?.id);

    leave();
    wait(399);
    expect(popupText()).toBe('About gamma');
    wait(1);
    expect(document.querySelector('[role="tooltip"]')).toBeNull();
  });

  it('picks the entry whose line band holds the pointer when lines overlap', () => {
    render();
    wrapper().style.lineHeight = '60px';
    setLine(title('Alpha'), new DOMRect(0, 0, 150, 100));
    setLine(title('Gamma'), new DOMRect(0, 60, 150, 100));

    moveTo(50, 70);
    expect(document.querySelector('[role="tooltip"]')?.textContent).toBe('About alpha');

    moveTo(50, 90);
    expect(document.querySelector('[role="tooltip"]')?.textContent).toBe('About gamma');
  });

  it('hides the popup 400ms after the pointer moves off the titles inside the component', () => {
    vi.useFakeTimers();
    render();
    hover(title('Alpha'));
    expect(document.querySelector('[role="tooltip"]')).not.toBeNull();
    moveTo(175, 20);
    wait(200);
    moveTo(180, 20);
    wait(199);
    expect(popupText()).toBe('About alpha');
    wait(1);
    expect(document.querySelector('[role="tooltip"]')).toBeNull();
  });

  it('keeps the popup when the pointer comes back to its entry before the delay ends', () => {
    vi.useFakeTimers();
    render();
    hover(title('Alpha'));
    moveTo(175, 20);
    wait(300);
    hover(title('Alpha'));
    wait(500);
    expect(popupText()).toBe('About alpha');
  });

  it('switches to another entry at once while the popup lingers', () => {
    vi.useFakeTimers();
    render();
    hover(title('Alpha'));
    moveTo(175, 20);
    wait(100);
    hover(title('Gamma'));
    expect(popupText()).toBe('About gamma');
    wait(1000);
    expect(popupText()).toBe('About gamma');
  });

  it('treats the separator as part of the entry before it', () => {
    render();
    const separators = Array.from(container.querySelectorAll('span')).filter((el) => el.textContent === ',');
    setLine(separators[0], new DOMRect(150, 0, 10, 40));
    setLine(separators[1], new DOMRect(350, 0, 10, 40));

    hover(separators[0]);
    expect(popupText()).toBe('About alpha');
    expect(title('Alpha').getAttribute('aria-describedby')).toBe(document.querySelector('[role="tooltip"]')?.id);
    expect((document.querySelector('[role="tooltip"]') as HTMLElement).style.maxWidth).toBe('150px');

    hover(separators[1]);
    expect(popupText()).toBe('About alpha');
  });

  it('renders the popup in a portal outside the component', () => {
    const portal = document.createElement('div');
    portal.id = 'test-portal';
    document.body.appendChild(portal);
    render({ portalId: 'test-portal' });
    hover(title('Alpha'));
    const popup = document.querySelector('[role="tooltip"]');
    expect(popup?.parentElement).toBe(portal);
    expect(container.contains(popup)).toBe(false);
    leave();
    portal.remove();
  });

  it('falls back to the body when there is no portal element', () => {
    render();
    hover(title('Alpha'));
    expect(document.querySelector('[role="tooltip"]')?.parentElement).toBe(document.body);
  });

  it('sizes the popup to its text when the width is auto (0)', () => {
    render({ settings: { popupWidth: 0 } });
    hover(title('Alpha'));
    const popup = document.querySelector('[role="tooltip"]') as HTMLElement;
    expect(popup.style.width).toBe('max-content');
    expect(popup.style.maxWidth).not.toBe('');
  });

  it('caps an auto-width popup at the width of the hovered title', () => {
    render({ settings: { popupWidth: 0 } });
    const alpha = title('Alpha');
    setLine(alpha, new DOMRect(10, 0, 120, 40));
    hover(alpha);
    const popup = document.querySelector('[role="tooltip"]') as HTMLElement;
    expect(popup.style.maxWidth).toBe('120px');
  });

  it('uses the set width when the width is manual', () => {
    render({ settings: { popupWidth: 0.2 } });
    hover(title('Alpha'));
    const popup = document.querySelector('[role="tooltip"]') as HTMLElement;
    expect(popup.style.width).toBe('20vw');
    expect(popup.style.maxWidth).toBe('');
  });

  it('shows no popup for an entry without a description', () => {
    render();
    hover(title('Beta'));
    expect(document.querySelector('[role="tooltip"]')).toBeNull();
  });

  const pointerDown = (pointerType: string) => act(() => {
    title('Alpha').dispatchEvent(Object.assign(new Event('pointerdown', { bubbles: true }), { pointerType }));
  });

  const scroll = () => act(() => {
    window.dispatchEvent(new Event('scroll'));
  });

  it('closes the popup on scroll after a touch', () => {
    render();
    pointerDown('touch');
    hover(title('Alpha'));
    expect(popupText()).toBe('About alpha');
    scroll();
    expect(document.querySelector('[role="tooltip"]')).toBeNull();
  });

  it('keeps the popup on scroll while the mouse still points at its entry', () => {
    render();
    pointerDown('mouse');
    hover(title('Alpha'));
    scroll();
    expect(popupText()).toBe('About alpha');
  });

  it('does nothing on click', () => {
    render();
    act(() => title('Alpha').click());
    expect(document.querySelector('[role="tooltip"]')).toBeNull();
    expect(document.body.children).toHaveLength(1);
  });

  it('shows no popup in the editor outside edit and preview modes', () => {
    render({ isEditor: true });
    hover(title('Alpha'));
    expect(document.querySelector('[role="tooltip"]')).toBeNull();

    render({ isEditor: true, isPreviewMode: true });
    hover(title('Alpha'));
    expect(document.querySelector('[role="tooltip"]')?.textContent).toBe('About alpha');
  });

  describe('popup animations', () => {
    const popup = () => document.querySelector('[role="tooltip"]') as HTMLElement | null;
    const popups = () => Array.from(document.querySelectorAll<HTMLElement>('[class*="-popup-"]'))
      .filter((el) => !el.className.includes('-popup-measure'));
    const endTransition = (el: HTMLElement, propertyName: string) => act(() => {
      el.dispatchEvent(Object.assign(new Event('transitionend', { bubbles: true }), { propertyName }));
    });

    it('none shows and hides without a transition', () => {
      vi.useFakeTimers();
      render();
      hover(title('Alpha'));
      expect(popup()?.className).toContain('-popup-none');
      leave();
      wait(400);
      expect(popup()).toBeNull();
    });

    it('fade opens from the closed state and closes before unmounting', () => {
      vi.useFakeTimers();
      render({ settings: { separator: ',', popupAnimation: 'fade' } });
      hover(title('Alpha'));
      expect(popup()?.className).toContain('-popup-fade');
      expect(popup()?.dataset.state).toBe('open');

      leave();
      wait(400);
      expect(popup()).toBeNull();
      expect(popups()).toHaveLength(1);
      expect(popups()[0].dataset.state).toBe('closed');
      expect(popups()[0].getAttribute('aria-hidden')).toBe('true');
      endTransition(popups()[0], 'opacity');
      expect(popups()).toHaveLength(0);
    });

    it('fade lets the previous popup finish closing while the next one opens', () => {
      vi.useFakeTimers();
      render({ settings: { separator: ',', popupAnimation: 'fade' } });
      hover(title('Alpha'));
      const alpha = popup()!;
      hover(title('Gamma'));

      expect(popup()?.textContent).toBe('About gamma');
      expect(popup()?.dataset.state).toBe('open');
      expect(popups()).toHaveLength(2);
      expect(alpha.isConnected).toBe(true);
      expect(alpha.textContent).toBe('About alpha');
      expect(alpha.dataset.state).toBe('closed');

      endTransition(alpha, 'opacity');
      expect(alpha.isConnected).toBe(false);
      expect(popups()).toEqual([popup()]);
    });

    it('turns a closing popup back when its entry is hovered again after another one', () => {
      vi.useFakeTimers();
      render({ settings: { separator: ',', popupAnimation: 'fade' } });
      hover(title('Alpha'));
      const alpha = popup()!;
      hover(title('Gamma'));
      hover(title('Alpha'));
      expect(popup()).toBe(alpha);
      expect(alpha.dataset.state).toBe('open');
      wait(1000);
      expect(popups()).toEqual([alpha]);
    });

    it('unmounts a closing popup even when its transition never ends', () => {
      vi.useFakeTimers();
      render({ settings: { separator: ',', popupAnimation: 'fade' } });
      hover(title('Alpha'));
      leave();
      wait(400);
      expect(popups()).toHaveLength(1);
      wait(400);
      expect(popups()).toHaveLength(0);
    });

    it('reopens a closing popup when its entry is hovered again', () => {
      vi.useFakeTimers();
      render({ settings: { separator: ',', popupAnimation: 'fade' } });
      hover(title('Alpha'));
      leave();
      wait(400);
      hover(title('Alpha'));
      expect(popup()?.dataset.state).toBe('open');
      wait(1000);
      expect(popup()?.textContent).toBe('About alpha');
    });

    it('fade opens a new popup for each entry', () => {
      render({ settings: { separator: ',', popupAnimation: 'fade' } });
      hover(title('Alpha'));
      const first = popup();
      hover(title('Gamma'));
      expect(popup()).not.toBe(first);
      expect(popup()?.textContent).toBe('About gamma');
    });

    it('track moves the same popup to the next entry with a transition', () => {
      render({ settings: { separator: ',', popupAnimation: 'track' } });
      hover(title('Alpha'));
      const first = popup();
      expect(first?.style.transition).toBe('');

      hover(title('Gamma'));
      expect(popup()).toBe(first);
      expect(popup()?.textContent).toBe('About gamma');
      expect(popup()?.style.transition).toContain('transform');
      expect(popup()?.style.transition).toContain('width');

      const transform = popup()?.style.transform;
      moveTo(450, 21);
      expect(popup()?.style.transform).toBe(transform);
    });

    it('track jumps instead of gliding when the page scrolls', () => {
      render({ settings: { separator: ',', popupAnimation: 'track' } });
      hover(title('Alpha'));
      hover(title('Gamma'));
      act(() => {
        window.dispatchEvent(new Event('scroll'));
      });
      expect(popup()?.style.transition).toBe('');
    });

    it('keeps the hidden measuring copy out of the accessibility tree', () => {
      render({ settings: { separator: ',', popupAnimation: 'track' } });
      hover(title('Alpha'));
      const measure = popup()?.previousElementSibling as HTMLElement;
      expect(measure.getAttribute('aria-hidden')).toBe('true');
      expect(measure.textContent).toBe('About alpha');
    });
  });
});

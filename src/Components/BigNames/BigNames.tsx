import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type React from 'react';
import { createPortal } from 'react-dom';
import { CommonComponentProps } from '../props';
import { scalingValue, useScopedStyles } from '../utils/index';
import { textStylesToCss, type TextStyles } from '../utils/textStylesToCss';

export type BigNamesContentItem = {
  title?: string;
  description?: string;
};

type Padding = { top: number; right: number; bottom: number; left: number };

export type BigNamesPopupAnimation = 'none' | 'fade' | 'track';

export type BigNamesSettings = {
  type?: 'a' | 'b' | 'c';
  wrapperWidth?: number;
  horizontalGap?: number;
  separator?: string;
  titleColor?: string;
  titleHoverColor?: string;
  titleFontFamily?: string;
  titleFontSettings?: { fontWeight: number; fontStyle: string };
  titleFontSize?: number;
  titleLineHeight?: number;
  titleLetterSpacing?: number;
  titleWordSpacing?: number;
  titleTextAppearance?: TextStyles['textAppearance'];
  popupWidth?: number;
  popupOffset?: number;
  popupAnimation?: BigNamesPopupAnimation;
  popupPadding?: Padding;
  popupBorderWidth?: number;
  popupCorners?: number;
  popupBackgroundColor?: string;
  popupBorderColor?: string;
  descriptionColor?: string;
  descriptionFontFamily?: string;
  descriptionFontSettings?: { fontWeight: number; fontStyle: string };
  descriptionFontSize?: number;
  descriptionLineHeight?: number;
  descriptionLetterSpacing?: number;
  descriptionWordSpacing?: number;
  descriptionTextAppearance?: TextStyles['textAppearance'];
};

type BigNamesProps = {
  settings?: BigNamesSettings;
  content?: BigNamesContentItem[];
  isEditor?: boolean;
  isPreviewMode?: boolean;
  isEditMode?: boolean;
  portalId?: string;
} & CommonComponentProps;

const GAP_CONTROL_MIN_PX = 20;
const POPUP_Z_INDEX = 9998;
const DEFAULT_PADDING: Padding = { top: 0, right: 0, bottom: 0, left: 0 };
const FADE_MS = 200;
const TRACK_MS = 300;
const CLOSE_FALLBACK_MS = FADE_MS + 100;
const TRACK_TRANSITION = `opacity ${FADE_MS}ms ease, transform ${TRACK_MS}ms ease, width ${TRACK_MS}ms ease, height ${TRACK_MS}ms ease`;
const POPUP_ANIMATIONS: readonly BigNamesPopupAnimation[] = ['none', 'fade', 'track'];

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

function getCSS(P: string): string {
  return `
.${P}-wrapper {
  position: relative;
  box-sizing: border-box;
  max-width: 100%;
  overflow: visible;
  overflow-wrap: anywhere;
  word-break: break-word;
}
.${P}-item {
  display: inline;
  white-space: normal;
  max-width: 100%;
}
.${P}-item-title {
  display: inline;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  word-break: break-word;
  color: var(--${P}-title-color);
  transition: color 0.2s ease;
}
.${P}-item-title-active {
  color: var(--${P}-title-hover-color, var(--${P}-title-color));
}
.${P}-item-separator {
  display: inline;
  white-space: pre-wrap;
  color: var(--${P}-title-color);
}
.${P}-type-a.${P}-wrapper {
  text-align: left;
}
.${P}-type-b.${P}-wrapper {
  text-align: center;
}
.${P}-type-c.${P}-wrapper {
  text-align: right;
}
.${P}-item-gap-host {
  display: inline-block;
  vertical-align: top;
  height: var(--${P}-line-height);
  position: relative;
  flex-shrink: 0;
}
.${P}-item-gap-control {
  position: absolute;
  top: 0;
  z-index: 2;
  pointer-events: auto;
}
.${P}-popup {
  position: fixed;
  left: 0;
  top: 0;
  z-index: ${POPUP_Z_INDEX};
  box-sizing: border-box;
  margin: 0;
  transform-origin: 0 0;
  border-style: solid;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  word-break: normal;
  text-align: left;
  pointer-events: none;
  visibility: hidden;
}
.${P}-popup.${P}-popup-measure {
  visibility: hidden !important;
  opacity: 1;
  transition: none;
}
.${P}-popup-fade,
.${P}-popup-track {
  opacity: 0;
  transition: opacity ${FADE_MS}ms ease;
}
.${P}-popup-fade[data-state="open"],
.${P}-popup-track[data-state="open"] {
  opacity: 1;
}
.${P}-popup-track {
  overflow: hidden;
}
`;
}

function resolveTitleStyle(settings: BigNamesSettings | undefined, isEditor?: boolean): React.CSSProperties {
  const textStyles: TextStyles = {
    fontSettings: {
      fontFamily: settings?.titleFontFamily ?? 'Arial',
      fontWeight: settings?.titleFontSettings?.fontWeight ?? 400,
      fontStyle: settings?.titleFontSettings?.fontStyle ?? 'normal',
    },
    fontSize: settings?.titleFontSize ?? 0.07,
    lineHeight: settings?.titleLineHeight,
    letterSpacing: settings?.titleLetterSpacing ?? 0,
    wordSpacing: settings?.titleWordSpacing ?? 0,
    textAppearance: settings?.titleTextAppearance,
    color: settings?.titleColor ?? '#000000',
  };
  const { color: _color, ...rest } = textStylesToCss(textStyles, isEditor);
  return rest;
}

function resolvePopupStyle(settings: BigNamesSettings | undefined, isEditor?: boolean): React.CSSProperties {
  const textStyles: TextStyles = {
    fontSettings: {
      fontFamily: settings?.descriptionFontFamily ?? 'Arial',
      fontWeight: settings?.descriptionFontSettings?.fontWeight ?? 400,
      fontStyle: settings?.descriptionFontSettings?.fontStyle ?? 'normal',
    },
    fontSize: settings?.descriptionFontSize ?? 0.00833,
    lineHeight: settings?.descriptionLineHeight,
    letterSpacing: settings?.descriptionLetterSpacing ?? 0,
    wordSpacing: settings?.descriptionWordSpacing ?? 0,
    textAppearance: settings?.descriptionTextAppearance,
    color: settings?.descriptionColor ?? '#000000',
  };
  const padding = settings?.popupPadding ?? DEFAULT_PADDING;
  const scaled = (value: number) => scalingValue(value, isEditor ?? false);

  const popupWidth = settings?.popupWidth ?? 0;
  const isAutoWidth = !(popupWidth > 0);

  return {
    ...textStylesToCss(textStyles, isEditor),
    width: isAutoWidth ? 'max-content' : scaled(popupWidth),
    paddingTop: scaled(padding.top),
    paddingRight: scaled(padding.right),
    paddingBottom: scaled(padding.bottom),
    paddingLeft: scaled(padding.left),
    borderWidth: scaled(Math.max(0, settings?.popupBorderWidth ?? 0)),
    borderColor: settings?.popupBorderColor ?? '#000000',
    borderRadius: scaled(Math.max(0, settings?.popupCorners ?? 0)),
    backgroundColor: settings?.popupBackgroundColor ?? '#FFFFFF',
  };
}

const TITLE_INDEX_ATTR = 'data-tooltip-index';

type PopupInstance = { key: number; index: number };
const SEPARATOR_ATTR = 'data-tooltip-separator';
const HIDE_DELAY_MS = 400;

type HoveredLine = {
  index: number;
  title: HTMLElement;
  rect: DOMRect;
  lineIndex: number;
};

function resolveLine(wrapper: HTMLElement, index: number, lineIndex: number): HoveredLine | null {
  const parts = Array.from(wrapper.querySelectorAll<HTMLElement>(`[${TITLE_INDEX_ATTR}="${index}"]`));
  const title = parts.find((el) => !el.hasAttribute(SEPARATOR_ATTR)) ?? parts[0];
  if (!title) return null;
  const rects = Array.from(title.getClientRects());
  if (!rects.length) return null;
  const line = Math.min(lineIndex, rects.length - 1);
  return { index, title, rect: rects[line], lineIndex: line };
}

function findHoveredLine(wrapper: HTMLElement, clientX: number, clientY: number): HoveredLine | null {
  const lineHeight = parseFloat(getComputedStyle(wrapper).lineHeight);
  const scale = getWrapperScale(wrapper);
  const parts = wrapper.querySelectorAll<HTMLElement>(`[${TITLE_INDEX_ATTR}]`);
  for (const part of Array.from(parts)) {
    const rects = Array.from(part.getClientRects());
    for (const [lineIndex, rect] of rects.entries()) {
      if (clientX < rect.left || clientX > rect.right) continue;
      const halfBand = (Number.isFinite(lineHeight) && lineHeight > 0 ? lineHeight * scale : rect.height) / 2;
      const middle = (rect.top + rect.bottom) / 2;
      if (clientY >= middle - halfBand && clientY < middle + halfBand) {
        const index = Number(part.getAttribute(TITLE_INDEX_ATTR));
        if (!part.hasAttribute(SEPARATOR_ATTR)) return { index, title: part, rect, lineIndex };
        return resolveLine(wrapper, index, Number.MAX_SAFE_INTEGER);
      }
    }
  }
  return null;
}

function getRenderScale(element: HTMLElement): number {
  const rendered = element.getBoundingClientRect().width;
  const own = parseFloat(getComputedStyle(element).width);
  return own > 0 && rendered > 0 ? rendered / own : 1;
}

function getWrapperScale(wrapper: HTMLElement): number {
  return getRenderScale(wrapper);
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), Math.max(min, max));
}

let measureContext: CanvasRenderingContext2D | null | undefined;

function applyTextTransform(text: string, textTransform: string): string {
  if (textTransform === 'uppercase') return text.toUpperCase();
  if (textTransform === 'lowercase') return text.toLowerCase();
  return text;
}

function getTextInkBounds(title: HTMLElement, lineRect: DOMRect, scale: number): { top: number; bottom: number } {
  const fallback = { top: lineRect.top, bottom: lineRect.bottom };
  if (measureContext === undefined) {
    try {
      measureContext = document.createElement('canvas').getContext('2d');
    } catch {
      measureContext = null;
    }
  }
  if (!measureContext) return fallback;

  const style = getComputedStyle(title);
  measureContext.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  const metrics = measureContext.measureText(applyTextTransform(title.textContent ?? '', style.textTransform));
  if (!(metrics.fontBoundingBoxAscent > 0)) return fallback;

  const baseline = lineRect.top + metrics.fontBoundingBoxAscent * scale;
  return {
    top: baseline - metrics.actualBoundingBoxAscent * scale,
    bottom: baseline + metrics.actualBoundingBoxDescent * scale,
  };
}

function placePopup(
  popup: HTMLElement,
  measure: HTMLElement,
  wrapper: HTMLElement,
  hovered: HoveredLine,
  isAutoWidth: boolean,
  animation: BigNamesPopupAnimation,
  animate: boolean,
) {
  const lineRect = hovered.rect;
  const articleWidth = getComputedStyle(wrapper).getPropertyValue('--cntrl-article-width').trim();
  for (const el of [popup, measure]) {
    if (articleWidth) el.style.setProperty('--cntrl-article-width', articleWidth);
  }
  const wrapperScale = getWrapperScale(wrapper);
  const maxWidth = isAutoWidth
    ? `${Math.min(lineRect.width, window.innerWidth) / wrapperScale}px`
    : '';
  measure.style.maxWidth = maxWidth;

  const origin = measure.getBoundingClientRect();
  const portalScale = getRenderScale(measure);
  const extraScale = wrapperScale / portalScale;
  const width = origin.width * extraScale;
  const height = origin.height * extraScale;
  const measured = getComputedStyle(measure);
  const offset = (parseFloat(measured.scrollMarginTop) || 0) * wrapperScale;

  const wrapperRect = wrapper.getBoundingClientRect();
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;

  let x = clamp(lineRect.left, wrapperRect.left, wrapperRect.right - width);
  x = clamp(x, 0, viewportWidth - width);

  const ink = getTextInkBounds(hovered.title, lineRect, wrapperScale);
  let y = ink.bottom + offset;
  const yAbove = ink.top - offset - height;
  if (y + height > viewportHeight && yAbove >= 0) y = yAbove;

  if (animation === 'track') {
    popup.style.transition = animate ? TRACK_TRANSITION : '';
    popup.style.maxWidth = 'none';
    popup.style.width = measured.width;
    popup.style.height = measured.height;
  } else {
    popup.style.maxWidth = maxWidth;
  }
  popup.style.transform = `translate(${(x - origin.left) / portalScale}px, ${(y - origin.top) / portalScale}px) scale(${extraScale})`;
  popup.style.visibility = 'visible';
  if (popup.dataset.state !== 'open') {
    void popup.getBoundingClientRect();
    popup.dataset.state = 'open';
  }
}

export function BigNames({
  settings,
  content,
  isEditor,
  isPreviewMode,
  isEditMode,
  portalId,
}: BigNamesProps) {
  const { prefix: P } = useScopedStyles();
  const scopedCss = useMemo(() => getCSS(P), [P]);
  const items = content ?? [];
  const type = settings?.type ?? 'a';
  const separator = settings?.separator ?? '';
  const wrapperWidth = typeof settings?.wrapperWidth === 'number' ? settings.wrapperWidth : 1;
  const horizontalGap = typeof settings?.horizontalGap === 'number' ? settings.horizontalGap : 0;
  const horizontalGapScaled = scalingValue(horizontalGap, isEditor ?? false);
  const gapControlWidth = `max(${horizontalGapScaled}, ${GAP_CONTROL_MIN_PX}px)`;
  const titleFontSize = settings?.titleFontSize ?? 0.07;
  const titleLineHeight = settings?.titleLineHeight ?? titleFontSize;
  const popupOffset = settings?.popupOffset ?? 0;
  const canShowPopup = !isEditor || Boolean(isPreviewMode) || Boolean(isEditMode);

  const popupAnimation = POPUP_ANIMATIONS.find((value) => value === settings?.popupAnimation) ?? 'none';

  const wrapperRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<{ x: number; y: number } | null>(null);
  const isTouchRef = useRef(false);
  const canShowPopupRef = useRef(canShowPopup);
  canShowPopupRef.current = canShowPopup;
  const isAutoWidthRef = useRef(false);
  isAutoWidthRef.current = !((settings?.popupWidth ?? 0) > 0);
  const animationRef = useRef(popupAnimation);
  animationRef.current = popupAnimation;

  const [active, setActive] = useState<PopupInstance | null>(null);
  const [leaving, setLeaving] = useState<PopupInstance[]>([]);
  const activeRef = useRef(active);
  const leavingRef = useRef(leaving);
  const nextKeyRef = useRef(0);
  const popupEls = useRef(new Map<number, HTMLDivElement>());
  const closeTimers = useRef(new Map<number, ReturnType<typeof setTimeout>>());
  const placedLines = useRef(new WeakMap<HTMLElement, string>());
  const renderedRef = useRef(active);
  renderedRef.current = active;
  const activeIndex = active?.index ?? null;
  const popupId = `${P}-popup`;

  const wrapperStyle = {
    width: scalingValue(wrapperWidth, isEditor ?? false),
    ...resolveTitleStyle(settings, isEditor),
    [`--${P}-line-height`]: scalingValue(titleLineHeight, isEditor ?? false),
    [`--${P}-title-color`]: settings?.titleColor ?? '#000000',
    ...(settings?.titleHoverColor ? { [`--${P}-title-hover-color`]: settings.titleHoverColor } : null),
  } as React.CSSProperties;

  const popupStyle = {
    ...resolvePopupStyle(settings, isEditor),
    scrollMarginTop: scalingValue(popupOffset, isEditor ?? false),
  };

  const anchorRef = useRef<{ index: number; lineIndex: number } | null>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const commitActive = useCallback((next: PopupInstance | null) => {
    activeRef.current = next;
    setActive(next);
  }, []);

  const commitLeaving = useCallback((next: PopupInstance[]) => {
    leavingRef.current = next;
    setLeaving(next);
  }, []);

  const cancelHide = useCallback(() => {
    if (hideTimerRef.current === null) return;
    clearTimeout(hideTimerRef.current);
    hideTimerRef.current = null;
  }, []);

  const clearCloseTimer = useCallback((key: number) => {
    const timer = closeTimers.current.get(key);
    if (timer !== undefined) clearTimeout(timer);
    closeTimers.current.delete(key);
  }, []);

  const removeLeaving = useCallback((key: number) => {
    clearCloseTimer(key);
    if (!leavingRef.current.some((popup) => popup.key === key)) return;
    commitLeaving(leavingRef.current.filter((popup) => popup.key !== key));
  }, [clearCloseTimer, commitLeaving]);

  const close = useCallback((popup: PopupInstance) => {
    const el = popupEls.current.get(popup.key);
    if (!el || animationRef.current === 'none' || el.dataset.state !== 'open') return;
    el.dataset.state = 'closed';
    commitLeaving([...leavingRef.current, popup]);
    closeTimers.current.set(popup.key, setTimeout(() => removeLeaving(popup.key), CLOSE_FALLBACK_MS));
  }, [commitLeaving, removeLeaving]);

  const reopen = useCallback((popup: PopupInstance, index: number) => {
    clearCloseTimer(popup.key);
    commitLeaving(leavingRef.current.filter((other) => other.key !== popup.key));
    const el = popupEls.current.get(popup.key);
    if (el) el.dataset.state = 'open';
    commitActive({ key: popup.key, index });
  }, [clearCloseTimer, commitActive, commitLeaving]);

  const show = useCallback((index: number) => {
    const current = activeRef.current;
    if (current?.index === index) return;
    if (animationRef.current === 'track') {
      if (current) {
        commitActive({ key: current.key, index });
        return;
      }
      const closing = leavingRef.current[leavingRef.current.length - 1];
      if (closing) reopen(closing, index);
      else commitActive({ key: nextKeyRef.current++, index });
      return;
    }
    if (current) close(current);
    const closing = leavingRef.current.find((popup) => popup.index === index);
    if (closing) reopen(closing, index);
    else commitActive({ key: nextKeyRef.current++, index });
  }, [close, commitActive, reopen]);

  const hide = useCallback(() => {
    cancelHide();
    anchorRef.current = null;
    const current = activeRef.current;
    if (!current) return;
    close(current);
    commitActive(null);
  }, [cancelHide, close, commitActive]);

  const hideNow = useCallback(() => {
    cancelHide();
    anchorRef.current = null;
    closeTimers.current.forEach((timer) => clearTimeout(timer));
    closeTimers.current.clear();
    if (activeRef.current) commitActive(null);
    if (leavingRef.current.length) commitLeaving([]);
  }, [cancelHide, commitActive, commitLeaving]);

  const place = useCallback((line: HoveredLine, force: boolean) => {
    const rendered = renderedRef.current;
    const current = activeRef.current;
    const popup = current ? popupEls.current.get(current.key) : undefined;
    const measure = measureRef.current;
    const wrapper = wrapperRef.current;
    if (!popup || !measure || !wrapper || !current) return;
    if (rendered?.key !== current.key || rendered.index !== line.index) return;
    const key = `${line.index}:${line.lineIndex}`;
    const placedLine = placedLines.current.get(popup);
    if (!force && placedLine === key) return;
    const animate = !force && placedLine !== undefined && animationRef.current === 'track';
    placePopup(popup, measure, wrapper, line, isAutoWidthRef.current, animationRef.current, animate);
    placedLines.current.set(popup, key);
  }, []);

  const sync = useCallback((force = false) => {
    const wrapper = wrapperRef.current;
    const pointer = pointerRef.current;
    if (!wrapper || !canShowPopupRef.current) {
      hideNow();
      return;
    }
    const hovered = pointer ? findHoveredLine(wrapper, pointer.x, pointer.y) : null;
    if (hovered) {
      cancelHide();
      anchorRef.current = { index: hovered.index, lineIndex: hovered.lineIndex };
      show(hovered.index);
      place(hovered, force);
      return;
    }

    const anchor = anchorRef.current;
    const line = anchor ? resolveLine(wrapper, anchor.index, anchor.lineIndex) : null;
    if (!line) {
      hide();
      return;
    }
    if (hideTimerRef.current === null) {
      hideTimerRef.current = setTimeout(() => {
        hideTimerRef.current = null;
        hide();
      }, HIDE_DELAY_MS);
    }
    place(line, force);
  }, [cancelHide, hideNow, hide, show, place]);

  const syncForced = useCallback(() => sync(true), [sync]);

  const handlePointerDown = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    isTouchRef.current = event.pointerType !== 'mouse';
  }, []);

  const handleMouseMove = useCallback((event: React.MouseEvent<HTMLDivElement>) => {
    pointerRef.current = { x: event.clientX, y: event.clientY };
    sync();
  }, [sync]);

  const handleMouseLeave = useCallback(() => {
    pointerRef.current = null;
    sync();
  }, [sync]);

  const clearHover = useCallback(() => {
    pointerRef.current = null;
    hideNow();
  }, [hideNow]);

  const handleTransitionEnd = useCallback((key: number, event: React.TransitionEvent<HTMLDivElement>) => {
    if (!closeTimers.current.has(key) || event.target !== event.currentTarget) return;
    if (event.propertyName === 'opacity') removeLeaving(key);
  }, [removeLeaving]);

  useEffect(() => {
    const timers = closeTimers.current;
    return () => {
      cancelHide();
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, [cancelHide]);

  useIsomorphicLayoutEffect(() => {
    if (activeIndex === null) return;
    sync();
  }, [active?.key, activeIndex, sync]);

  useIsomorphicLayoutEffect(() => {
    if (renderedRef.current === null) return;
    syncForced();
  }, [settings, isEditor, popupAnimation, syncForced]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleScroll = () => {
      if (isTouchRef.current) clearHover();
      else syncForced();
    };
    window.addEventListener('scroll', handleScroll, { capture: true, passive: true });
    window.addEventListener('resize', syncForced);
    return () => {
      window.removeEventListener('scroll', handleScroll, { capture: true });
      window.removeEventListener('resize', syncForced);
    };
  }, [activeIndex, syncForced, clearHover]);

  useEffect(() => {
    if (!canShowPopup) clearHover();
  }, [canShowPopup, clearHover]);

  const describe = (index: number) => (canShowPopup ? items[index]?.description?.trim() : undefined);
  const activeDescription = activeIndex !== null ? describe(activeIndex) : undefined;
  const popups = (active && activeDescription ? [...leaving, active] : leaving)
    .filter((popup) => describe(popup.index))
    .sort((a, b) => a.key - b.key);
  const portalTarget = popups.length && typeof document !== 'undefined'
    ? (portalId ? document.getElementById(portalId) : null) ?? document.body
    : null;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: scopedCss }} />
      <div
        ref={wrapperRef}
        className={`${P}-wrapper ${P}-type-${type}`}
        style={wrapperStyle}
        onPointerDown={canShowPopup ? handlePointerDown : undefined}
        onMouseMove={canShowPopup ? handleMouseMove : undefined}
        onMouseLeave={canShowPopup ? handleMouseLeave : undefined}
      >
        {items.map((item, index) => {
          const hasDescription = Boolean(item.description?.trim());
          const isInteractive = hasDescription && canShowPopup;
          const isActive = isInteractive && activeIndex === index;
          const isLast = index === items.length - 1;

          return (
            <div key={index} className={`${P}-item`}>
              {item.title ? (
                <span
                  className={[
                    `${P}-item-title`,
                    isActive ? `${P}-item-title-active` : undefined,
                  ].filter(Boolean).join(' ')}
                  {...(isInteractive ? { [TITLE_INDEX_ATTR]: index } : null)}
                  aria-describedby={isActive ? popupId : undefined}
                >
                  {item.title}
                </span>
              ) : null}
              {!isLast && separator ? (
                <span
                  className={`${P}-item-separator`}
                  {...(isInteractive ? { [TITLE_INDEX_ATTR]: index, [SEPARATOR_ATTR]: '' } : null)}
                >
                  {separator}
                </span>
              ) : null}
              {!isLast && (
                <div
                  className={`${P}-item-gap-host`}
                  style={{ width: horizontalGapScaled }}
                >
                  {isEditMode && (
                    <div
                      data-controls="horizontalGap"
                      data-controls-axis="x"
                      data-controls-min="0"
                      className={`${P}-item-gap-control`}
                      style={{
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: gapControlWidth,
                        height: '100%',
                      }}
                    />
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
      {portalTarget ? createPortal(
        <>
          <div
            key="measure"
            ref={measureRef}
            aria-hidden="true"
            data-selection="none"
            className={`${P}-popup ${P}-popup-measure`}
            style={popupStyle}
          >
            {activeDescription}
          </div>
          {popups.map((popup) => {
            const isActivePopup = popup === active;
            return (
              <div
                key={popup.key}
                ref={(el) => {
                  if (el) popupEls.current.set(popup.key, el);
                  else popupEls.current.delete(popup.key);
                }}
                id={isActivePopup ? popupId : undefined}
                role={isActivePopup ? 'tooltip' : undefined}
                aria-hidden={isActivePopup ? undefined : 'true'}
                data-selection="none"
                className={`${P}-popup ${P}-popup-${popupAnimation}`}
                style={popupStyle}
                onTransitionEnd={(event) => handleTransitionEnd(popup.key, event)}
              >
                {describe(popup.index)}
              </div>
            );
          })}
        </>,
        portalTarget,
      ) : null}
    </>
  );
}

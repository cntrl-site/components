import { BigNames } from './BigNames';
import { ComponentSchemaV1, SchemaProperty } from '../../types/SchemaV1';

const textAppearanceProperties = {
  textTransform: { type: 'string' as const, enum: ['none', 'uppercase', 'lowercase', 'capitalize'] },
  textDecoration: { type: 'string' as const, enum: ['none', 'underline'] },
  fontVariant: { type: 'string' as const, enum: ['normal', 'small-caps'] },
};

type TextStylePrefix = 'title' | 'description';

function createTextStyleProperties(prefix: TextStylePrefix): Record<string, SchemaProperty> {
  return {
    [`${prefix}FontFamily`]: {
      type: 'string',
      scope: 'common',
      title: 'Font family',
      display: { type: 'font-family-select' },
    },
    [`${prefix}FontSettings`]: {
      type: 'object',
      scope: 'common',
      title: '',
      display: { type: 'font-settings-weight' },
      properties: {
        fontWeight: { type: 'number' },
        fontStyle: { type: 'string' },
      },
    },
    [`${prefix}FontSize`]: {
      type: 'number',
      scope: 'layout',
      title: 'Font Size',
      display: { type: 'font-size' },
    },
    [`${prefix}LineHeight`]: {
      type: 'number',
      scope: 'layout',
      title: 'Line Height',
      display: { type: 'line-height-input' },
    },
    [`${prefix}LetterSpacing`]: {
      type: 'number',
      scope: 'layout',
      title: 'Letter Spacing',
      display: { type: 'letter-spacing-input' },
    },
    [`${prefix}WordSpacing`]: {
      type: 'number',
      scope: 'layout',
      title: 'Word Spacing',
      display: { type: 'word-spacing-input' },
    },
    [`${prefix}TextAppearance`]: {
      type: 'object',
      scope: 'layout',
      title: 'Text Appearance',
      display: { type: 'text-appearance' },
      properties: textAppearanceProperties,
    },
  };
}

function createTextStyleDefaults(prefix: TextStylePrefix, fontFamily: string) {
  return {
    [`${prefix}FontFamily`]: fontFamily,
    [`${prefix}FontSettings`]: { fontWeight: 400, fontStyle: 'normal' },
    [`${prefix}WordSpacing`]: 0,
    [`${prefix}TextAppearance`]: {
      textTransform: 'none',
      textDecoration: 'none',
      fontVariant: 'normal',
    },
  };
}

function createTextStyleGroup(prefix: TextStylePrefix, title: string) {
  return {
    type: 'group' as const,
    title,
    items: [
      `${prefix}FontFamily`,
      `${prefix}FontSettings`,
      {
        type: 'row' as const,
        items: [`${prefix}FontSize`, `${prefix}LineHeight`, `${prefix}LetterSpacing`, `${prefix}WordSpacing`],
      },
      `${prefix}TextAppearance`,
    ],
  };
}

function createColorProperty(title: string): SchemaProperty {
  return {
    type: 'string',
    scope: 'common',
    title,
    display: { type: 'palette-color-picker' },
  };
}

const DEFAULT_CONTENT_ITEMS = [
  { title: 'Neil Armstrong', description: 'Commander of Apollo 11 and the first person to walk on the Moon, on 20 July 1969. He was a former test pilot who also flew Gemini 8, where he performed the first docking of two spacecraft in orbit.' },
  { title: 'Buzz Aldrin', description: 'Lunar module pilot on Apollo 11 and the second person to walk on the Moon. On Gemini 12 he developed spacewalk techniques that made extravehicular work practical. He has remained a strong advocate for human missions to Mars.' },
  { title: 'John Glenn', description: 'The first American to orbit Earth, aboard Friendship 7 in 1962. He later served 24 years as a U.S. senator. In 1998, at age 77, he flew on the Space Shuttle Discovery and became the oldest person in space at the time.' },
  { title: 'Alan Shepard', description: 'The first American in space, on a suborbital Mercury flight in 1961. Ten years later he commanded Apollo 14 and walked on the Moon, where he famously hit golf balls.' },
  { title: 'Sally Ride', description: 'The first American woman in space, flying aboard Challenger in 1983. She was a physicist who later served on the investigation boards for both the Challenger and Columbia disasters. She also founded a company to encourage girls to study science.' },
  { title: 'Gus Grissom', description: 'The second American in space and the first person to fly in space twice. He died in 1967, along with Ed White and Roger Chaffee, when a fire broke out in the Apollo 1 cabin during a launch rehearsal.' },
  { title: 'Jim Lovell', description: 'Flew four missions, including Apollo 8, the first crewed flight to orbit the Moon. He commanded Apollo 13, which was crippled by an oxygen tank explosion, and he and his crew made it home safely. The rescue was later dramatized in the film Apollo 13.' },
  { title: 'Ed White', description: 'The first American to perform a spacewalk, on Gemini 4 in 1965. He enjoyed it so much he was reluctant to go back inside. He died in the Apollo 1 fire in 1967.' },
  { title: 'Mae Jemison', description: 'The first African American woman in space, flying aboard Endeavour in 1992. She is a physician and engineer who had served in the Peace Corps. After NASA she founded several science and technology initiatives.' },
  { title: 'Eugene Cernan', description: 'Commander of Apollo 17 and, as of today, the last person to walk on the Moon, in December 1972. He also flew Gemini 9A and Apollo 10, making him one of only three people to travel to the Moon twice.' },
  { title: 'Peggy Whitson', description: 'Has spent about 675 days in space, more than any other American. She was the first woman to command the ISS. She has also performed 10 spacewalks, the most by any woman.' },
  { title: 'Scott Kelly', description: 'Spent nearly a year on the ISS in 2015–16. NASA’s “Twins Study” compared him with his identical twin brother Mark, also an astronaut, who stayed on Earth. The study gave valuable data on how long spaceflight affects the human body.' },
];

const paletteBookmarkItems = [
  'titleColor',
  'titleHoverColor',
  'descriptionColor',
  'popupBackgroundColor',
  'popupBorderColor',
];

const schema: ComponentSchemaV1 = {
  type: 'object',
  version: 1,
  content: {
    type: 'array',
    display: {
      type: 'array',
    },
    items: {
      type: 'object',
      properties: {
        title: {
          type: 'string',
          label: 'Title',
          contentKey: 'title',
          placeholder: 'Add Title...',
          display: { type: 'text-input' },
        },
        description: {
          type: 'string',
          label: 'Description',
          placeholder: 'Add Description...',
          display: { type: 'text-input' },
        },
      },
      required: ['title'],
    },
    default: DEFAULT_CONTENT_ITEMS,
  },
  settings: {
    sizing: 'auto auto',
    properties: {
      type: {
        type: 'string',
        scope: 'layout',
        title: '',
        display: { type: 'radio-group' },
        enum: ['a', 'b', 'c'],
      },
      wrapperWidth: {
        type: 'number',
        scope: 'layout',
        title: 'Width',
        display: { type: 'numeric-input' },
        min: 0,
        max: 9999,
      },
      separator: {
        type: 'string',
        scope: 'common',
        title: 'Separator',
        display: { type: 'label-input' },
      },
      horizontalGap: {
        type: 'number',
        scope: 'layout',
        title: 'Gutter',
        min: 0,
        display: { type: 'range-control' },
      },
      popupWidth: {
        type: 'number',
        scope: 'layout',
        title: 'Width',
        display: { type: 'numeric-input' },
        min: 1,
        max: 9999,
      },
      popupOffset: {
        type: 'number',
        scope: 'layout',
        title: 'Offset',
        display: { type: 'numeric-input' },
        min: -9999,
        max: 9999,
      },
      popupPadding: {
        type: 'object',
        scope: 'layout',
        title: 'Padding',
        display: { type: 'padding-controls' },
      },
      popupBorderWidth: {
        type: 'number',
        scope: 'layout',
        title: 'Stroke',
        display: { type: 'numeric-input' },
        min: 0,
        max: 20,
      },
      popupCorners: {
        type: 'number',
        scope: 'layout',
        title: 'Round corners',
        min: 0,
        display: { type: 'numeric-input' },
      },
      popupAnimation: {
        type: 'string',
        scope: 'common',
        title: 'Animation',
        display: { type: 'toggle-cycle', enum: ['none', 'fade', 'open', 'track'] },
      },
      titleColor: createColorProperty('Title Default'),
      titleHoverColor: createColorProperty('Title Hover'),
      descriptionColor: createColorProperty('Description'),
      popupBackgroundColor: createColorProperty('BG Popup'),
      popupBorderColor: createColorProperty('Stroke Popup'),
      ...createTextStyleProperties('title'),
      ...createTextStyleProperties('description'),
    },
    defaults: {
      type: 'a',
      separator: ',',
      popupAnimation: 'none',
      titleColor: '#000000',
      titleHoverColor: '#4E4E4E',
      descriptionColor: '#000000',
      popupBackgroundColor: '#FFFFFF',
      popupBorderColor: '#000000',
      ...createTextStyleDefaults('title', 'Goudy Bookletter 1911'),
      ...createTextStyleDefaults('description', 'Arial'),
      titleLetterSpacing: 0,
      descriptionLetterSpacing: 0,
    },
    layoutDefaults: {
      d: {
        wrapperWidth: 1,
        popupBorderWidth: 1 / 1440,
        popupCorners: 0,
        horizontalGap: 0.006944,
        popupWidth: 300 / 1440,
        popupOffset: 0.004,
        popupPadding: { top: 0.00694, right: 0.00694, bottom: 0.00694, left: 0.00694 },
        titleFontSize: 0.0625,
        titleLineHeight: 86 / 1440,
        titleLetterSpacing: -0.00034722,
        descriptionFontSize: 0.00833,
        descriptionLineHeight: 0.0125,
      },
      m: {
        wrapperWidth: 1,
        popupBorderWidth: 1 / 375,
        popupCorners: 0,
        horizontalGap: 0.026666,
        popupWidth: 0.6,
        popupOffset: 0.016,
        popupPadding: { top: 0.0267, right: 0.0267, bottom: 0.0267, left: 0.0267 },
        titleFontSize: 60 / 375,
        titleLineHeight: 50 / 375,
        descriptionFontSize: 13 / 375,
        descriptionLineHeight: 18 / 375,
      },
      t: {
        wrapperWidth: 1,
        popupBorderWidth: 1 / 768,
        popupCorners: 0,
        horizontalGap: 0.01302,
        popupWidth: 250 / 768,
        popupOffset: 0.0078,
        popupPadding: { top: 0.013, right: 0.013, bottom: 0.013, left: 0.013 },
        titleFontSize: 70 / 768,
        titleLineHeight: 70 / 768,
        descriptionFontSize: 13 / 768,
        descriptionLineHeight: 18 / 768,
      },
    },
    layout: [
      '__componentName__',
      'type',
      'wrapperWidth',
      'horizontalGap',
      'popupWidth',
      'popupOffset',
      'popupPadding',
      'popupBorderWidth',
      'popupCorners',
      'titleFontSize',
      'titleLineHeight',
      'titleLetterSpacing',
      'titleWordSpacing',
      'descriptionFontSize',
      'descriptionLineHeight',
      'descriptionLetterSpacing',
      'descriptionWordSpacing',
    ],
  },
  panels: [
    {
      id: 'general',
      icon: 'settings',
      title: 'General',
      tooltip: 'General Settings',
      layout: [
        '__componentName__',
        'type',
        { type: 'row', title: '', items: ['wrapperWidth', 'separator'] },
        { type: 'row', title: 'Popup', items: ['popupWidth', 'popupOffset'] },
        'popupPadding',
        { type: 'row', title: '', items: ['popupBorderWidth', 'popupCorners'] },
        { type: 'row', title: '', items: ['popupAnimation'] },
      ],
    },
    {
      id: 'typeStyle',
      icon: 'text-icon',
      title: 'Type Style',
      tooltip: 'Typography',
      layout: [
        createTextStyleGroup('title', 'Title'),
        createTextStyleGroup('description', 'Description'),
      ],
    },
  ],
  paletteBookmark: {
    items: paletteBookmarkItems,
    panelIds: ['general', 'typeStyle'],
  },
};

export const BigNamesComponent = {
  element: BigNames,
  id: 'big-names',
  name: 'Big Names',
  category: 'lists',
  layoutMode: 'structured' as const,
  preview: {
    type: 'image' as const,
    url: 'https://cdn.cntrl.site/component-assets/Big-Names-preview.png ',
  },
  version: 1,
  defaultSize: {
    d: {
      width: 720,
      height: 540,
    },
  },
  fontSettingsPaths: {
    content: [],
    parameters: [
      { path: 'titleFontFamily' },
      { path: 'descriptionFontFamily' },
    ],
  },
  fontRelations: {
    titleFontSettings: 'titleFontFamily',
    descriptionFontSettings: 'descriptionFontFamily',
  },
  schema,
};

import { Slider20 } from './Slider20';
import { ComponentSchemaV1 } from '../../types/SchemaV1';

const schema: ComponentSchemaV1 = {
  type: 'object',
  version: 1,
  settings: {
    sizing: 'manual',
    properties: {
      trigger: {
        type: 'object',
        scope: 'common',
        title: 'Trigger',
        display: {
          type: 'toggle-cycle-numeric-input',
          enum: ['click', 'drag', 'auto'],
          inputs: {
            click: 'none',
            drag: 'none',
            auto: 'single',
          },
          defaultValue: 3,
          showDash: false,
        },
        min: 1,
        max: 5,
        properties: {
          sizeType: { type: 'string' },
          value: { type: 'number' },
          min: { type: 'number' },
          max: { type: 'number' },
        },
      },
      direction: {
        type: 'string',
        scope: 'common',
        title: 'Direction',
        display: { type: 'toggle-cycle', enum: ['horizontal', 'vertical'] },
      },
      transition: {
        type: 'string',
        scope: 'common',
        title: 'Transition',
        display: { type: 'toggle-cycle', enum: ['slide', 'fade in', 'reveal'] },
      },
      imageCorners: {
        type: 'number',
        scope: 'layout',
        title: 'Round corners',
        min: 0,
        display: { type: 'numeric-input' },
      },
      transitionSpeed: {
        type: 'number',
        scope: 'common',
        title: 'Speed',
        display: { type: 'speed-control' },
        min: 0,
        max: 2,
      },
      nav: {
        type: 'string',
        scope: 'common',
        title: 'Nav',
        display: { type: 'toggle-cycle', enum: ['classic', 'no'] },
      },
      navSize: {
        type: 'string',
        scope: 'layout',
        title: 'Nav Size',
        display: { type: 'toggle-cycle', enum: ['s', 'm', 'l'] },
      },
      navUnit: {
        type: 'number',
        scope: 'layout',
        title: '',
        display: { type: 'numeric-input', visible: false },
        min: 0,
        max: 1,
      },
      controls: {
        type: ['string', 'null'] as const,
        scope: 'common',
        title: '',
        display: { type: 'settings-image-input' },
      },
      controlsMaxWidth: {
        type: 'number',
        scope: 'layout',
        title: 'Max Width',
        display: { type: 'numeric-input' },
        min: 0,
        max: 9999,
      },
      show: {
        type: 'string',
        scope: 'common',
        title: 'Show',
        display: { type: 'toggle-cycle', enum: ['always', 'on hover', 'never'] },
      },
      paddingX: {
        type: 'number',
        scope: 'layout',
        title: 'Padding X',
        display: { type: 'numeric-input' },
        min: -9999,
        max: 9999,
      },
      paddingY: {
        type: 'number',
        scope: 'layout',
        title: 'Padding Y',
        display: { type: 'numeric-input' },
        min: -9999,
        max: 9999,
      },
      controlsColor: {
        type: 'string',
        scope: 'common',
        title: 'Controls Default',
        display: { type: 'palette-color-picker' },
      },
      controlsHoverColor: {
        type: 'string',
        scope: 'common',
        title: 'Controls Hover',
        display: { type: 'palette-color-picker' },
      },
      navColor: {
        type: 'string',
        scope: 'common',
        title: 'Dot Nav',
        display: { type: 'palette-color-picker' },
      },
      navPaginationColor: {
        type: 'string',
        scope: 'common',
        title: 'Active Nav',
        display: { type: 'palette-color-picker' },
      },
      navBackgroundColor: {
        type: 'string',
        scope: 'common',
        title: 'BG Nav',
        display: { type: 'palette-color-picker' },
      },
      linkColor: {
        type: 'string',
        scope: 'common',
        title: 'Link Default',
        display: { type: 'palette-color-picker' },
      },
      titleColor: {
        type: 'string',
        scope: 'common',
        title: 'Text Default',
        display: { type: 'palette-color-picker' },
      },
      titleFontFamily: {
        type: 'string',
        scope: 'common',
        title: 'Font family',
        display: { type: 'font-family-select' },
      },
      titleFontSettings: {
        type: 'object',
        scope: 'common',
        title: '',
        display: { type: 'font-settings-weight' },
        properties: {
          fontWeight: { type: 'number' },
          fontStyle: { type: 'string' },
        },
      },
      titleFontSize: {
        type: 'number',
        scope: 'layout',
        title: 'Font Size',
        display: { type: 'font-size' },
      },
      titleLineHeight: {
        type: 'number',
        scope: 'layout',
        title: 'Line Height',
        display: { type: 'line-height-input' },
      },
      titleLetterSpacing: {
        type: 'number',
        scope: 'layout',
        title: 'Letter Spacing',
        display: { type: 'letter-spacing-input' },
      },
      titleWordSpacing: {
        type: 'number',
        scope: 'layout',
        title: 'Word Spacing',
        display: { type: 'word-spacing-input' },
      },
      titleTextAppearance: {
        type: 'object',
        scope: 'layout',
        title: 'Text Appearance',
        display: { type: 'text-appearance' },
        properties: {
          textTransform: { type: 'string', enum: ['none', 'uppercase', 'lowercase', 'capitalize'] },
          textDecoration: { type: 'string', enum: ['none', 'underline'] },
          fontVariant: { type: 'string', enum: ['normal', 'small-caps'] },
        },
      },
      captionMarginTop: {
        type: 'number',
        scope: 'layout',
        title: 'Caption margin top',
        min: 0,
        max: 100,
        display: { type: 'range-control' },
      },
    },
    defaults: {
      trigger: {
        sizeType: 'drag',
        value: 3,
        min: 1,
        max: 5,
      },
      direction: 'horizontal',
      transition: 'slide',
      transitionSpeed: 1,
      nav: 'classic',
      controls: null,
      show: 'always',
      controlsColor: '#000000',
      controlsHoverColor: '#3F3F3F',
      navColor: '#A4A4A4',
      navPaginationColor: '#FFFFFF',
      navBackgroundColor: '#000000',
      linkColor: '#2E12F0',
      titleColor: '#000000',
      titleFontFamily: 'Arial',
      titleFontSettings: {
        fontWeight: 400,
        fontStyle: 'normal',
      },
      titleLetterSpacing: 0,
      titleWordSpacing: 0,
      titleTextAppearance: {
        textTransform: 'none',
        textDecoration: 'none',
        fontVariant: 'normal',
      },
    },
    layoutDefaults: {
      d: {
        controlsMaxWidth: 30 / 1440,
        paddingX: 0,
        paddingY: 0,
        captionMarginTop: 10 / 1440,
        titleFontSize: 16 / 1440,
        titleLineHeight: 16 / 1440,
        navSize: 'm',
        navUnit: 1 / 1440,
        imageCorners: 0,
      },
      t: {
        controlsMaxWidth: 30 / 768,
        paddingX: -10 / 768,
        paddingY: 0,
        captionMarginTop: 10 / 768,
        titleFontSize: 16 / 768,
        titleLineHeight: 16 / 768,
        navSize: 'm',
        navUnit: 1 / 768,
        imageCorners: 0,
      },
      m: {
        controlsMaxWidth: 30 / 375,
        paddingX: -14 / 375,
        paddingY: 0,
        captionMarginTop: 10 / 375,
        titleFontSize: 16 / 375,
        titleLineHeight: 16 / 375,
        navSize: 'm',
        navUnit: 1 / 375,
        imageCorners: 0,
      },
    },
    displayRules: [
      {
        if: { name: 'show', value: 'never' },
        then: { name: 'properties.controlsColor.display.visible', value: false },
      },
      {
        if: { name: 'show', value: 'never' },
        then: { name: 'properties.controlsHoverColor.display.visible', value: false },
      },
      {
        if: { name: 'nav', value: 'no' },
        then: { name: 'properties.navColor.display.visible', value: false },
      },
      {
        if: { name: 'nav', value: 'no' },
        then: { name: 'properties.navPaginationColor.display.visible', value: false },
      },
      {
        if: { name: 'nav', value: 'no' },
        then: { name: 'properties.navBackgroundColor.display.visible', value: false },
      },
      {
        if: { name: 'nav', value: 'no' },
        then: { name: 'properties.navSize.display.visible', value: false },
      },
    ],
    layout: [
      '__componentName__',
      'trigger',
      'direction',
      'transition',
      'transitionSpeed',
      'imageCorners',
      'nav',
      'navSize',
      'controls',
      'controlsMaxWidth',
      'show',
      'paddingX',
      'paddingY',
      'captionMarginTop',
      'titleFontSize',
      'titleLineHeight',
      'titleLetterSpacing',
      'titleWordSpacing',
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
        { type: 'row', title: '', items: ['trigger', 'direction'] },
        { type: 'row', title: '', items: ['transition', 'transitionSpeed'] },
        { type: 'row', title: '', items: ['nav', 'navSize'] },
        { type: 'row', title: 'Image', items: ['imageCorners'] },
        {
          type: 'group',
          title: 'Controls',
          items: [
            { type: 'row', title: '', items: ['controls', 'controlsMaxWidth'] },
            { type: 'row', title: '', items: ['paddingX', 'paddingY'] },
            { type: 'row', title: '', items: ['show'] },
          ],
        },
      ],
    },
    {
      id: 'typeStyle',
      icon: 'text-icon',
      title: 'Type Style',
      tooltip: 'Typography',
      layout: [
        '__componentName__',
        {
          type: 'group',
          title: 'Title',
          items: [
            'titleFontFamily',
            'titleFontSettings',
            { type: 'row', items: ['titleFontSize', 'titleLineHeight', 'titleLetterSpacing', 'titleWordSpacing'] },
            'titleTextAppearance',
          ],
        },
      ],
    },
  ],
  paletteBookmark: {
    items: [
      'controlsColor',
      'controlsHoverColor',
      'navPaginationColor',
      'navColor',
      'navBackgroundColor',
      'titleColor',
      'linkColor',
    ],
    panelIds: ['general', 'typeStyle'],
  },
  content: {
    type: 'array',
    settings: {
      allowsCollection: true,
      addItemFromFileExplorer: true,
    },
    items: {
      type: 'object',
      properties: {
        image: {
          type: 'object',
          label: 'Image',
          contentKey: 'gallery',
          display: {
            type: 'media-input',
            isObjectFitEditable: false,
          },
          properties: {
            assetId: { type: 'string' },
            name: { type: 'string' },
          },
          required: ['assetId', 'name'],
        },
        imageCaption: {
          placeholder: 'Add Caption...',
          label: 'Description',
          contentKey: 'title',
          display: { type: 'rich-text' },
        },
      },
      required: ['image'],
    },
    default: [
      {
        image: {
          assetId: '01M3QM74XESYN1HRYH9VRTZ5CK',
        },
        imageCaption: [
          { type: 'paragraph', children: [{ text: 'Earth-orbital mission' }] },
        ],
      },
      {
        image: {
          assetId: '01M3QM74XERA3G7J0J00XVKEXX',
        },
        imageCaption: [
          { type: 'paragraph', children: [{ text: 'Salton Sea from Above' }] },
        ],
      },
      {
        image: {
          assetId: '01M3QM74XEE2101QD8PM6E4JSA',
        },
        imageCaption: [
          { type: 'paragraph', children: [{ text: 'Lunar Module Pilot' }] },
        ],
      },
      {
        image: {
          assetId: '01M3QM74XEVZ9F59FC7M9BA63Q',
        },
        imageCaption: [
          { type: 'paragraph', children: [{ text: 'Lunar Module 3 porch' }] },
        ],
      },
      {
        image: {
          assetId: '01M3QM74XEGBJMJ7Q63KMZY6NA',
        },
        imageCaption: [
          { type: 'paragraph', children: [{ text: 'Command Module' }] },
        ],
      },
    ],
  },
};

export const Slider20Component = {
  element: Slider20,
  id: 'slider-2-0',
  name: 'Slider 2.0',
  category: 'galleries',
  version: 1,
  defaultSize: {
    d: {
      width: 400,
      height: 400,
    },
    t: {
      width: 400,
      height: 400,
    },
    m: {
      width: 300,
      height: 300,
    },
  },
  preview: {
    type: 'image' as const,
    url: 'https://cdn.cntrl.site/component-assets/Slider.mp4',
  },
  schema,
  assetsPaths: {
    content: [{ path: 'image.assetId', placeholderEnabled: true }],
    parameters: [{ path: 'controls' }],
  },
  fontSettingsPaths: {
    content: [],
    parameters: [{ path: 'titleFontFamily' }],
  },
  fontRelations: {
    titleFontSettings: 'titleFontFamily',
  },
};

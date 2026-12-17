import { Grid } from './Grid';
import { ComponentSchemaV1, LayoutItem } from '../../types/SchemaV1';

const defaultCloseIconUrl = '01M3SBP3P8CMVMM1ZZ0QVD2PPF';

const textStyleProperties = {
  fontSettings: {
    type: 'object' as const,
    display: { type: 'font-settings-weight' },
    properties: {
      fontWeight: { type: 'number' as const },
      fontStyle: { type: 'string' as const },
    },
  },
  fontSize: {
    type: 'number' as const,
    display: { type: 'font-size' },
  },
  lineHeight: {
    type: 'number' as const,
    display: { type: 'line-height-input' },
  },
  letterSpacing: {
    type: 'number' as const,
    display: { type: 'letter-spacing-input' },
  },
  wordSpacing: {
    type: 'number' as const,
    display: { type: 'word-spacing-input' },
  },
  textAppearance: {
    type: 'object' as const,
    display: { type: 'text-appearance' },
    properties: {
      textTransform: { type: 'string' as const, enum: ['none', 'uppercase', 'lowercase', 'capitalize'] },
      textDecoration: { type: 'string' as const, enum: ['none', 'underline'] },
      fontVariant: { type: 'string' as const, enum: ['normal', 'small-caps'] },
    },
  }
};

const paletteBookmarkItems = [
  'titleColor',
  'subtitleColor',
  'lightboxCounterColor',
  'closeIconColor',
  'closeIconHoverColor',
] as const;

export const gridTextSettingsGroup: LayoutItem = {
  type: 'group',
  title: 'Text',
  items: [
    { type: 'row', items: ['textAlign', 'textBoxWidth'] },
    { type: 'row', items: ['showText'] },
  ],
};

const schema: ComponentSchemaV1 = {
  type: 'object',
  version: 1,
  content: {
      type: 'array',
      settings: {
        allowsCollection: true,
        addItemWithoutImage: true,
        allowsVideo: true,
      },
      display: {
        type: 'array',
      },
      items: {
        type: 'object',
        properties: {
          title: {
            type: 'string',
            label: 'Title',
            placeholder: 'Add Title...',
            contentKey: 'title',
            display: {
              type: 'text-input',
            },
          },
          subtitle: {
            type: 'string',
            label: 'Subtitle',
            contentKey: 'subtitle',
            placeholder: 'Add Subtitle...',
            display: {
              type: 'text-input',
            },
          },
          gallery: {
            type: 'array',
            contentKey: 'gallery',
            label: 'Gallery',
            display: {
              type: 'media-pair-list-input',
            },
            items: {
              type: 'object',
              properties: {
                media: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      assetId: { type: 'string' },
                      name: { type: 'string' },
                      type: {
                        type: 'string',
                        enum: ['image', 'video', 'vimeo', 'youtube'],
                      },
                      objectFit: {
                        type: 'string',
                        enum: ['cover', 'contain'],
                      },
                    },
                  },
                },
              },
            },
          },
          link: {
            type: 'object',
            label: 'Link',
            contentKey: 'link',
            display: {
              type: 'link-input',
            },
          },
        },
        required: ['gallery'],
      },
      default: [
        {
          title: `Earth-orbital mission`,
          subtitle: 'Hasselblad SWC/ Zeiss Biogon 38 mm / SO-368 Ektachrome',
          gallery: [{
            media: [{
              assetId: '01M3QM74XESYN1HRYH9VRTZ5CK',
              name: '',
              objectFit: 'cover',
            }, {
              assetId: '',
              name: '',
              objectFit: 'cover',
            }],
          }],
          link: { type: 'url', value: '', target: 'blank' }
        },
        {
          title: 'Salton Sea from Above',
          subtitle: 'Hasselblad 500 EL / Zeiss Sonnar 250 mm / SO-368 Ektachrome',
          gallery: [{
            media: [{
              assetId: '01M3QM74XERA3G7J0J00XVKEXX',
              name: '',
              objectFit: 'cover',
            }, {
              assetId: '',
              name: '',
              objectFit: 'cover',
            }],
          }],
          link: { type: 'url', value: '', target: 'blank' }
        },
        {
          title: 'Lunar Module Pilot',
          subtitle: 'Hasselblad 500 EL / Zeiss Planar 80 mm / SO-368 Ektachrome',
          gallery: [{
            media: [{
              assetId: '01M3QM74XEE2101QD8PM6E4JSA',
              name: '',
              objectFit: 'cover',
            }, {
              assetId: '',
              name: '',
              objectFit: 'cover',
            }],
          }],
          link: { type: 'url', value: '', target: 'blank' }
        },
        {
          title: 'Lunar Module 3 porch',
          subtitle: 'Hasselblad 500 EL / Zeiss Planar 80 mm / SO-368 Ektachrome',
          gallery: [{
            media: [{
              assetId: '01M3QM74XEVZ9F59FC7M9BA63Q',
              name: '',
              objectFit: 'cover',
            }, {
              assetId: '',
              name: '',
              objectFit: 'cover',
            }],
          }],
          link: { type: 'url', value: '', target: 'blank' }
        },
        {
          title: 'Command Module',
          subtitle: 'Hasselblad 500 EL / Zeiss Planar 80 mm / SO-368 Ektachrome',
          gallery: [{
            media: [{
              assetId: '01M3QM74XEGBJMJ7Q63KMZY6NA',
              name: '',
              objectFit: 'cover',
            }, {
              assetId: '',
              name: '',
              objectFit: 'cover',
            }],
          }, {
            media: [{
              assetId: '01M3QM74XEZCK8SJPAFXCKG8QN',
              name: '',
              objectFit: 'cover',
            }, {
              assetId: '',
              name: '',
              objectFit: 'cover',
            }],
          }, {
            media: [{
              assetId: '01M3QM74XE20C38X4NND20C5R4',
              name: '',
              objectFit: 'cover',
            }, {
              assetId: '',
              name: '',
              objectFit: 'cover',
            }],
          }],
          link: { type: 'url', value: '', target: 'blank' }
        },
        {
          title: 'CSM and Lunar Module LM',
          subtitle: 'Hasselblad 500 EL / Zeiss Planar 80 mm / SO-368 Ektachrome',
          gallery: [{
            media: [{
              assetId: '01M3QM74XEBS5231QA4355P4VQ',
              name: '',
              objectFit: 'cover',
            }, {
              assetId: '',
              name: '',
              objectFit: 'cover',
            }],
          }],
          link: { type: 'url', value: '', target: 'blank' }
        },
        {
          title: 'David R. Scott during EVA',
          subtitle: 'Hasselblad 500 EL / Zeiss Planar 80 mm / SO-368 Ektachrome',
          gallery: [{
            media: [{
              assetId: '01M3QM74XEWT5YM43KF6PEYRCV',
              name: '',
              objectFit: 'cover',
            }, {
              assetId: '',
              name: '',
              objectFit: 'cover',
            }],
          }],
          link: { type: 'url', value: '', target: 'blank' }
        },
        {
          title: 'Fourth day of the mission',
          subtitle: 'Hasselblad 500 EL / Zeiss Planar 80 mm / SO-368 Ektachrome',
          gallery: [{
            media: [{
              assetId: '01M3QM74XES6MX14JTT1CF24BB',
              name: '',
              objectFit: 'cover',
            }, {
              assetId: '',
              name: '',
              objectFit: 'cover',
            }],
          }],
          link: { type: 'url', value: '', target: 'blank' }
        },
        {
          title: 'Landing of the Spider1',
          subtitle: 'Hasselblad SWC/ Zeiss Biogon 38 mm / SO-368 Ektachrome',
          gallery: [{
            media: [{
              assetId: '01M3QM74XEMGJWCYNPZ3ETQTKM',
              name: '',
              objectFit: 'cover',
            }, {
              assetId: '',
              name: '',
              objectFit: 'cover',
            }],
          }],
          link: { type: 'url', value: '', target: 'blank' }
        },
      ],
  },
  settings: {
    sizing: 'auto auto',
    properties: {
      type: {
        type: 'string',
        scope: 'layout',
        title: '',
        display: { type: 'radio-group' },
        enum: ['a', 'b'],
      },
      textAlign: {
        type: 'string',
        scope: 'layout',
        title: 'Align',
        display: { type: 'toggle-cycle', enum: ['left', 'center', 'right'] },
      },
      gridLayout: {
        type: 'grid-layout',
        scope: 'layout',
        display: { type: 'grid-layout' },
        gridParams: {
          type: 'object',
          properties: {
            columnsCount: {
              type: 'number',
              title: 'Columns',
              min: 1,
              max: 4
            },
            wrapperWidth: {
              type: 'number',
              title: 'Width',
              min: 0,
            },
            entryWidth: {
              type: 'number',
              title: 'Entry',
              min: 0,
            },
            horizontalGap: {
              type: 'number',
              title: 'Gutter',
              min: 0,
            }
          }
        }
      },
      textBoxWidth: {
        type: 'number',
        scope: 'layout',
        title: 'Width (%)',
        display: { type: 'percentage-input' },
        min: 0,
      },
      verticalGap: {
        type: 'number',
        scope: 'layout',
        title: 'Vertical Gap',
        display: { type: 'numeric-input' },
        min: 0,
        max: 1000,
      },
      showText: {
        type: 'boolean',
        scope: 'common',
        title: 'Show',
        display: { type: 'toggle-cycle', enum: ['always', 'on hover'] },
      },
      alignEntries: {
        type: 'boolean',
        scope: 'layout',
        title: 'Align entries',
        display: { type: 'toggle-cycle', enum: ['on', 'off'] },
      },
      align: {
        type: 'string',
        scope: 'layout',
        title: 'Align',
        display: { type: 'toggle-cycle', enum: ['top', 'center', 'bottom'] },
      },
      entriesCount: {
        type: 'number',
        scope: 'layout',
        title: 'Entries #',
        display: { type: 'toggle-numeric-input', enum: ['auto', 'fixed'] },
        min: 1,
      },
      lightbox: {
        type: 'boolean',
        scope: 'common',
        title: 'Lightbox',
        display: { type: 'toggle-cycle', enum: ['on', 'off'] },
      },
      imageDisplay: {
        type: 'object',
        scope: 'common',
        title: 'Display',
        display: { type: 'image-ratio-control' },
        properties: {
          display: {
            type: 'string',
            enum: ['fit', 'cover'],
          },
          ratioValue: {
            type: 'string',
            enum: ['1:1', '2:3', '3:4', '4:5', '16:9'],
          },
          reversed: {
            type: 'boolean',
          },
        },
      },
      hover: {
        type: 'string',
        scope: 'common',
        title: 'Hover',
        display: { type: 'toggle-cycle', enum: ['none', 'zoom-in', 'greyscale', 'scale-down'] },
      },
      imageCorners: {
        type: 'number',
        scope: 'layout',
        title: 'Round corners',
        min: 0,
        display: { type: 'numeric-input' },
      },
      lightboxImageDisplay: {
        type: 'string',
        scope: 'common',
        title: 'Display',
        display: { type: 'toggle-cycle', enum: ['fit', 'cover'] },
      },
      closeIcon: {
        type: ['string', 'null'] as const,
        scope: 'common',
        title: '',
        display: { type: 'settings-image-input' },
      },
      closeIconMaxWidth: {
        type: 'number',
        scope: 'layout',
        title: 'Max Width',
        display: { type: 'full-width-input' },
        min: 0,
        max: 1,
      },
      closeIconColor: {
        type: 'string',
        scope: 'common',
        title: 'Icon Default',
        display: { type: 'settings-color-picker' },
      },
      closeIconHoverColor: {
        type: 'string',
        scope: 'common',
        title: 'Icon Hover',
        display: { type: 'settings-color-picker' },
      },
      contentMarginTop: {
        type: 'number',
        scope: 'layout',
        title: 'Content margin top',
        min: 0,
        display: { type: 'range-control' },
      },
      iconMarginRight: {
        type: 'number',
        scope: 'layout',
        title: 'Icon margin right',
        min: 0,
        display: { type: 'range-control' },
      },
      slider: {
        type: 'boolean',
        scope: 'common',
        title: 'Slider',
        display: { type: 'toggle-cycle', enum: ['on', 'off'] },
      },
      sliderTiming: {
        type: 'number',
        scope: 'common',
        title: 'Timing (Sec)',
        display: { type: 'common-numeric-input' },
        min: 1,
        max: 10,
      },
      direction: {
        type: 'string',
        scope: 'common',
        title: 'Direction',
        display: { type: 'toggle-cycle', enum: ['horizontal', 'vertical', 'random'], enabled: true },
      },
      transition: {
        type: 'string',
        scope: 'common',
        title: 'Transition',
        display: { type: 'toggle-cycle', enum: ['fade', 'slide'] },
      },
      titleMarginTop: {
        type: 'number',
        scope: 'layout',
        title: 'Title margin top',
        min: 0,
        max: 100,
        display: { type: 'range-control' },
      },
      subtitleMarginTop: {
        type: 'number',
        scope: 'layout',
        title: 'Subtitle margin top',
        min: 0,
        max: 100,
        display: { type: 'range-control' },
      },
      titleColor: {
        type: 'string',
        scope: 'common',
        title: 'Title Entry',
        display: { type: 'palette-color-picker' },
      },
      subtitleColor: {
        type: 'string',
        scope: 'common',
        title: 'Subtitle Entry',
        display: { type: 'palette-color-picker' },
      },
      lightboxCounterColor: {
        type: 'string',
        scope: 'common',
        title: 'Counter Lightbox',
        display: { type: 'palette-color-picker' },
      },
      titleFontFamily: {
        type: 'string',
        scope: 'common',
        title: 'Font family',
        display: { type: 'font-family-select' },
      },
      titleFontSettings: {
        ...textStyleProperties.fontSettings,
        scope: 'common',
        title: '',
        display: { type: 'font-settings-weight' },
      },
      titleFontSize: {
        type: 'number',
        scope: 'layout',
        title: 'Input Font Size',
        display: { type: 'font-size' },
      },
      titleLineHeight: {
        type: 'number',
        scope: 'layout',
        title: 'Input Line Height',
        display: { type: 'line-height-input' },
      },
      titleLetterSpacing: {
        type: 'number',
        scope: 'layout',
        title: 'Input Letter Spacing',
        display: { type: 'letter-spacing-input' },
      },
      titleWordSpacing: {
        type: 'number',
        scope: 'layout',
        title: 'Input Word Spacing',
        display: { type: 'word-spacing-input' },
      },
      titleTextAppearance: {
        type: 'object',
        scope: 'layout',
        title: 'Input Text Appearance',
        display: { type: 'text-appearance' },
      },
      subtitleFontFamily: {
        type: 'string',
        scope: 'common',
        title: 'Font family',
        display: { type: 'font-family-select' },
      },
      subtitleFontSettings: {
        ...textStyleProperties.fontSettings,
        scope: 'common',
        title: '',
        display: { type: 'font-settings-weight' },
      },
      subtitleFontSize: {
        type: 'number',
        scope: 'layout',
        title: 'Subtitle Font Size',
        display: { type: 'font-size' },
      },
      subtitleLineHeight: {
        type: 'number',
        scope: 'layout',
        title: 'Subtitle Line Height',
        display: { type: 'line-height-input' },
      },
      subtitleLetterSpacing: {
        type: 'number',
        scope: 'layout',
        title: 'Subtitle Letter Spacing',
        display: { type: 'letter-spacing-input' },
      },
      subtitleWordSpacing: {
        type: 'number',
        scope: 'layout',
        title: 'Subtitle Word Spacing',
        display: { type: 'word-spacing-input' },
      },
      subtitleTextAppearance: {
        type: 'object',
        scope: 'layout',
        title: 'Subtitle Text Appearance',
        display: { type: 'text-appearance' },
      },
      lightboxCounterFontFamily: {
        type: 'string',
        scope: 'common',
        title: 'Font family',
        display: { type: 'font-family-select' },
      },
      lightboxCounterFontSettings: {
        ...textStyleProperties.fontSettings,
        scope: 'common',
        title: '',
        display: { type: 'font-settings-weight' },
      },
      lightboxCounterFontSize: {
        type: 'number',
        scope: 'layout',
        title: 'Input Font Size',
        display: { type: 'font-size' },
      },
      lightboxCounterLineHeight: {
        type: 'number',
        scope: 'layout',
        title: 'Input Line Height',
        display: { type: 'line-height-input' },
      },
      lightboxCounterLetterSpacing: {
        type: 'number',
        scope: 'layout',
        title: 'Input Letter Spacing',
        display: { type: 'letter-spacing-input' },
      },
      lightboxCounterWordSpacing: {
        type: 'number',
        scope: 'layout',
        title: 'Input Word Spacing',
        display: { type: 'word-spacing-input' },
      },
      lightboxCounterTextAppearance: {
        type: 'object',
        scope: 'layout',
        title: 'Input Text Appearance',
        display: { type: 'text-appearance' },
      },
    },
    defaults: {
      lightbox: 'on',
      closeIcon: defaultCloseIconUrl,
      closeIconColor: '#FFFFFF',
      closeIconHoverColor: '#999999',
      imageDisplay: {
        display: 'fit',
        ratioValue: '2:3',
        reversed: false,
      },
      lightboxImageDisplay: 'fit',
      hover: 'none',
      slider: 'on',
      sliderTiming: 3,
      direction: 'horizontal',
      transition: 'fade',
      showText: 'always',
      alignEntries: 'off',
      align: 'top',
      titleColor: '#000000',
      subtitleColor: '#000000',
      lightboxCounterColor: '#DEDDDD',
      titleFontFamily: 'Arial',
      titleFontSettings: {
        fontWeight: 400,
        fontStyle: 'normal',
      },
      titleLetterSpacing: 0,
      titleWordSpacing: 0,
      titleTextAppearance: {
        textTransform: 'uppercase',
        textDecoration: 'none',
        fontVariant: 'normal',
      },
      subtitleFontFamily: 'Goudy Bookletter 1911',
      subtitleFontSettings: {
        fontWeight: 400,
        fontStyle: 'normal',
      },
      subtitleLetterSpacing: 0,
      subtitleWordSpacing: 0,
      subtitleTextAppearance: {
        textTransform: 'none',
        textDecoration: 'none',
        fontVariant: 'normal',
      },
      lightboxCounterFontFamily: 'Goudy Bookletter 1911',
      lightboxCounterFontSettings: {
        fontWeight: 400,
        fontStyle: 'normal',
      },
      lightboxCounterLetterSpacing: 0,
      lightboxCounterWordSpacing: 0,
      lightboxCounterTextAppearance: {
        textTransform: 'none',
        textDecoration: 'none',
        fontVariant: 'normal',
      },
    },
    layoutDefaults: {
      m: {
        type: 'b',
        textAlign: 'center',
        gridLayout: {
          entryWidth: 0.8,
          horizontalGap: 0.0533,
          wrapperWidth: 1,
          columnsCount: 1,
          lockedParam: null,
        },
        textBoxWidth: 100,
        verticalGap: 0.266,
        entriesCount: 0,
        titleMarginTop: 0.02,
        subtitleMarginTop: 0.02,
        titleStroke: 0.003,
        titleCorners: 0.192,
        imageCorners: 0,
        subtitlePadding: { top: 0.0373, right: 0.0373, bottom: 0.0373, left: 0.0373 },
        titlePadding: { top: 0.0373, right: 0.0373, bottom: 0.0373, left: 0.0373 },
        titleFontSize: 0.1066,
        titleLineHeight: 0.0853,
        subtitleFontSize: 0.056,
        subtitleLineHeight: 0.064,
        lightboxCounterFontSize: 0.0373,
        lightboxCounterLineHeight: 0.0373,
        contentMarginTop: 0.0810,
        closeIconMaxWidth: 0.0810,
        iconMarginRight: 0.05405,
      },
      t: {
        type: 'b',
        textAlign: 'center',
        gridLayout: {
          entryWidth: 0.1041,
          horizontalGap: 0.26041,
          wrapperWidth: 1,
          columnsCount: 3,
          lockedParam: null,
        },
        textBoxWidth: 250,
        verticalGap: 0.09722,
        entriesCount: 0,
        titleMarginTop: 0.01953125,
        subtitleMarginTop: 0.008,
        titleStroke: 0.001,
        titleCorners: 0.05,
        imageCorners: 0,
        subtitlePadding: { top: 0.01, right: 0.01, bottom: 0.01, left: 0.01 },
        titlePadding: { top: 0.01, right: 0.01, bottom: 0.01, left: 0.01 },
        titleFontSize: 0.03255,
        titleLineHeight: 0.03255,
        titleLetterSpacing: -0.00118,
        subtitleFontSize: 0.01822,
        subtitleLineHeight: 0.02083,
        lightboxCounterFontSize: 0.01,
        lightboxCounterLineHeight: 0.01,
        contentMarginTop: 0.026,
        closeIconMaxWidth: 0.03906,
        iconMarginRight: 0.026,
      },
      d: {
        type: 'b',
        textAlign: 'center',
        gridLayout: {
          entryWidth: 0.0833,
          horizontalGap: 0.25,
          wrapperWidth: 1,
          columnsCount: 3,
          lockedParam: null,
        },
        textBoxWidth: 200,
        verticalGap: 0.09722,
        entriesCount: 0,
        titleMarginTop: 0.008,
        subtitleMarginTop: 0.008,
        titleStroke: 0.001,
        titleCorners: 0.05,
        imageCorners: 0,
        subtitlePadding: { top: 0.01, right: 0.01, bottom: 0.01, left: 0.01 },
        titlePadding: { top: 0.01, right: 0.01, bottom: 0.01, left: 0.01 },
        titleFontSize: 0.027,
        titleLineHeight: 0.0222,
        titleLetterSpacing: -0.00118,
        subtitleFontSize: 0.01,
        subtitleLineHeight: 0.01,
        lightboxCounterFontSize: 0.01,
        lightboxCounterLineHeight: 0.01,
        contentMarginTop: 0.01,
        closeIconMaxWidth: 0.0125,
        iconMarginRight: 0.01,
      }
    },
    displayRules: [
      {
        if: { name: 'transition', value: 'fade' },
        then: { name: 'properties.direction.display.enabled', value: false },
      },
      {
        if: { name: 'lightbox', value: 'off' },
        then: { name: 'properties.lightboxImageDisplay.display.enabled', value: false },
      },
      {
        if: { name: 'lightbox', value: 'off' },
        then: { name: 'properties.closeIcon.display.visible', value: false },
      },
      {
        if: { name: 'lightbox', value: 'off' },
        then: { name: 'properties.closeIconMaxWidth.display.visible', value: false },
      },
      {
        if: { name: 'lightbox', value: 'off' },
        then: { name: 'properties.closeIconColor.display.visible', value: false },
      },
      {
        if: { name: 'lightbox', value: 'off' },
        then: { name: 'properties.closeIconHoverColor.display.visible', value: false },
      },
      {
        if: { name: 'imageDisplay.display', value: 'cover' },
        then: { name: 'properties.align.display.enabled', value: false },
      },
    ],
    layout: [
      '__componentName__',
      'name',
      'type',
      'gridLayout',
      'textAlign',
      'textBoxWidth',
      'verticalGap',
      'showText',
      'alignEntries',
      'align',
      'entriesCount',
      'lightbox',
      'imageDisplay',
      'imageCorners',
      'hover',
      'lightboxImageDisplay',
      'contentMarginTop',
      'closeIconMaxWidth',
      'iconMarginRight',
      'slider',
      'sliderTiming',
      'direction',
      'transition',
      'transition',
      'titleMarginTop',
      'subtitleMarginTop'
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
        {
          type: 'row',
          title: 'Grid',
          items: [
            {type: 'group', title: '', items: ['gridLayout']},
          ],
        },
        {type: 'row', title: '', items: ['verticalGap', 'entriesCount']},
        {type: 'row', title: '', items: ['alignEntries', 'align']},
        gridTextSettingsGroup,
      ],
    },
    {
      id: 'imageSettings',
      icon: 'cover',
      title: 'Image settings',
      tooltip: 'Image settings',
      layout: [
        '__componentName__',
        {type: 'row', title: 'Image', items: ['imageDisplay', 'imageCorners']},
        {type: 'row', title: '', items: ['hover']},
        {
          type: 'row',
          title: 'Lightbox',
          items: ['lightbox', 'lightboxImageDisplay']
        },
        { type: 'row', title: 'Close icon', items: ['closeIcon', 'closeIconMaxWidth'] },
        {
          type: 'row',
          title: 'Slider',
          items: [
            { type: 'group', title: '', items: ['slider', 'direction']},
            { type: 'group', title: '', items: ['sliderTiming', 'transition']},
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
          items: ['titleFontFamily', 'titleFontSettings', { type: 'row', items: ['titleFontSize', 'titleLineHeight', 'titleLetterSpacing', 'titleWordSpacing'] }, 'titleTextAppearance'],
        },
        {
          type: 'group',
          title: 'Subtitle',
          items: ['subtitleFontFamily', 'subtitleFontSettings', { type: 'row', items: ['subtitleFontSize', 'subtitleLineHeight', 'subtitleLetterSpacing', 'subtitleWordSpacing'] }, 'subtitleTextAppearance'],
        },
        {
          type: 'group',
          title: 'Lightbox Counter',
          items: ['lightboxCounterFontFamily', 'lightboxCounterFontSettings', { type: 'row', items: ['lightboxCounterFontSize', 'lightboxCounterLineHeight', 'lightboxCounterLetterSpacing', 'lightboxCounterWordSpacing'] }, 'lightboxCounterTextAppearance'],
        },
      ],
    },
  ],
  paletteBookmark: {
    items: [...paletteBookmarkItems],
    panelIds: ['general', 'imageSettings', 'typeStyle'],
    stateItems: {
      default: ['titleColor', 'subtitleColor', 'lightboxCounterColor', 'closeIconColor', 'closeIconHoverColor'],
    },
  },
};

export const GridComponent = {
  element: Grid,
  id: 'grid',
  name: 'Neptune',
  category: 'grids',
  layoutMode: 'structured' as const,
  preview: {
    type: 'image' as const,
    url: 'https://cdn.cntrl.site/component-assets/Neptune_Grid.png',
  },
  version: 1,
  defaultSize: {
    d: {
      width: 720,
      height: 540,
    }
  },
  assetsPaths: {
    content: [{ path: 'gallery.media.assetId', placeholderEnabled: true }],
    parameters: [{ path: 'closeIcon' }],
  },
  fontSettingsPaths: {
    content: [],
    parameters: [{ path: 'titleFontFamily' }, { path: 'subtitleFontFamily' }, { path: 'lightboxCounterFontFamily' }],
  },
  fontRelations: {
    titleFontSettings: 'titleFontFamily',
    subtitleFontSettings: 'subtitleFontFamily',
    lightboxCounterFontSettings: 'lightboxCounterFontFamily',
  },
  schema,
};

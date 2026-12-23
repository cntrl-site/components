import { Grid } from './Grid';
import { GridComponent, gridTextSettingsGroup } from './GridComponent';
import { ComponentSchemaV1, LayoutItem, SchemaDisplayRule, SchemaProperty } from '../../types/SchemaV1';

const droppedKeys = new Set(['gridLayout', 'verticalGap', 'alignEntries', 'entriesCount', 'align']);

const neptuneSettings = GridComponent.schema.settings;

const TEXT_BOX_WIDTH = 100;

const MOBILE_WIDTH = 375;

const layoutTextDefaults: Record<string, Record<string, number>> = {
  m: {
    titleFontSize: 25 / MOBILE_WIDTH,
    titleLineHeight: 25 / MOBILE_WIDTH,
    subtitleFontSize: 14 / MOBILE_WIDTH,
    subtitleLineHeight: 16 / MOBILE_WIDTH,
  },
};

function withoutDropped<T extends Record<string, unknown>>(values: T): T {
  return Object.fromEntries(Object.entries(values).filter(([key]) => !droppedKeys.has(key))) as T;
}

function getRuleSettingKeys(rule: SchemaDisplayRule): string[] {
  const conditions = Array.isArray(rule.if) ? rule.if : [rule.if];
  return [
    ...conditions.map(condition => condition.name.split('.')[0]),
    rule.then.name.replace(/^properties\./, '').split('.')[0],
  ];
}

const imageDisplay: SchemaProperty = {
  type: 'string',
  scope: 'common',
  title: 'Display',
  display: { type: 'toggle-cycle', enum: ['fit', 'cover'] },
};

export type CustomGridType = 'masonry' | 'rows' | 'custom';

const textGrowth: SchemaProperty = {
  type: 'string',
  scope: 'common',
  title: 'Text growth',
  display: { type: 'toggle-cycle', enum: ['inside', 'outside'] },
};

const generalPanelLayout: LayoutItem[] = [
  '__componentName__',
  'type',
  { type: 'row', title: 'Grid', items: ['customGrid'] },
  gridTextSettingsGroup,
];

const builderKeys = new Set(['imageDisplay', 'textGrowth']);

function withoutBuilderKeys(layout: LayoutItem[]): LayoutItem[] {
  return layout.flatMap((item): LayoutItem[] => {
    if (typeof item === 'string') return builderKeys.has(item) ? [] : [item];
    if (item.type !== 'row' && item.type !== 'group') return [item];
    const items = withoutBuilderKeys(item.items);
    return items.length > 0 ? [{ ...item, items }] : [];
  });
}

function createSchema(gridType: CustomGridType): ComponentSchemaV1 {
  const customGrid: SchemaProperty = {
    type: 'object',
    scope: 'common',
    title: '',
    display: { type: 'custom-grid-layout', gridType },
  };
  return {
    ...GridComponent.schema,
    settings: {
      ...neptuneSettings,
      properties: {
        ...withoutDropped(neptuneSettings.properties),
        customGrid,
        textGrowth,
        imageDisplay,
      },
      defaults: {
        ...withoutDropped(neptuneSettings.defaults),
        imageDisplay: 'cover',
        customGrid: { preset: 0 },
        textGrowth: 'inside',
      },
      layoutDefaults: Object.fromEntries(
        Object.entries(neptuneSettings.layoutDefaults ?? {}).map(([layoutKey, values]) => [
          layoutKey,
          { ...withoutDropped(values), textBoxWidth: TEXT_BOX_WIDTH, ...layoutTextDefaults[layoutKey] },
        ]),
      ),
      displayRules: (neptuneSettings.displayRules ?? [])
        .filter(rule => !getRuleSettingKeys(rule).some(key => droppedKeys.has(key))),
      layout: withoutBuilderKeys([
        ...(neptuneSettings.layout ?? []).filter(item => typeof item !== 'string' || !droppedKeys.has(item)),
        'customGrid',
      ]),
    },
    panels: GridComponent.schema.panels?.map(panel => ({
      ...panel,
      layout: withoutBuilderKeys(panel.id === 'general' ? generalPanelLayout : panel.layout),
    })),
  };
}

function createCustomGridComponent(id: string, name: string, gridType: CustomGridType, previewUrl: string) {
  return {
    ...GridComponent,
    element: Grid,
    id,
    name,
    preview: {
      type: 'image' as const,
      url: previewUrl,
    },
    schema: createSchema(gridType),
  };
}

export const MasonryGridComponent = createCustomGridComponent(
  'custom-grid-masonry',
  'Masonry',
  'masonry',
  'https://cdn.cntrl.site/component-assets/Grid-Masonry-preview.png',
);
export const RowsGridComponent = createCustomGridComponent(
  'custom-grid-rows',
  'Rows',
  'rows',
  'https://cdn.cntrl.site/component-assets/Grid-Rows-preview.png',
);
export const CustomGridComponent = createCustomGridComponent(
  'custom-grid',
  'Freeform',
  'custom',
  'https://cdn.cntrl.site/component-assets/Grid-Freeform-preview.png',
);

import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { Form } from './Form';
import { FormComponent } from './FormComponent';
import { defaultFieldsItems } from './defaultFields';

function renderFieldNames(settingsOverrides: Record<string, unknown>): string[] {
  const { defaults, layoutDefaults } = FormComponent.schema.settings;
  const settings = { ...defaults, ...layoutDefaults.d, ...settingsOverrides };
  const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
  try {
    const markup = renderToStaticMarkup(<Form settings={settings as never} />);
    return [...markup.matchAll(/<(?:input|textarea|select)[^>]*\bname="([^"]*)"/g)].map(match => match[1]);
  } finally {
    consoleError.mockRestore();
  }
}

describe('Stacked Form fields', () => {
  it('allows up to nine fields', () => {
    expect(FormComponent.schema.settings.properties.fieldsToShow.max).toBe(9);
    expect(defaultFieldsItems).toHaveLength(9);
  });

  it('fills fields a form saved before the limit was raised from the defaults', () => {
    const savedWithSeven = defaultFieldsItems.slice(0, 7).map(field => ({ ...field, label: `Saved ${field.label}` }));
    const names = renderFieldNames({ fieldsToShow: 9, fields: savedWithSeven });
    expect(names).toEqual(defaultFieldsItems.map(field => field.name));
  });

  it('keeps the saved fields when there are already nine', () => {
    const saved = defaultFieldsItems.map((field, i) => ({ ...field, name: `field${i + 1}` }));
    const names = renderFieldNames({ fieldsToShow: 9, fields: saved });
    expect(names).toEqual(saved.map(field => field.name));
  });
});

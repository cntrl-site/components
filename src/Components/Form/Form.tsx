import React, { useMemo, useState } from 'react';
import { CommonComponentProps } from '../props';
import { buildColorVars, getFormFieldValidationError, scalingValue, useScopedStyles } from '../utils/index';
import { omitTextColors, textStylesToCss, type TextStyles } from '../utils/textStylesToCss';
import { defaultFieldsItems } from './defaultFields';

function sv(px: number): string {
  return `calc(var(--cntrl-article-width, 100vw) * ${px / 1440})`;
}

const CALENDAR_ICON = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2'%3E%3Crect x='3' y='5' width='18' height='16' rx='2'/%3E%3Cpath d='M3 10h18M8 3v4M16 3v4'/%3E%3C/svg%3E")`;
const CHEVRON_ICON = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`;
export const DEFAULT_SELECT_OPTIONS = ['One', 'Two'];

function fieldOptions(field: FormFieldItem): string[] {
  const options = (field.options ?? []).filter((option) => option.trim().length > 0);
  return options.length ? options : DEFAULT_SELECT_OPTIONS;
}

const NATIVE_TEXT_BOX_TYPES: FormFieldType[] = ['select', 'date'];
const DEFAULT_LABEL_GAP = 4 / 1440;

function paddingAroundCenteredText(top: number, bottom: number): { top: number; bottom: number } {
  return { top: Math.max(0, top - bottom), bottom: Math.max(0, bottom - top) };
}

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function getCSS(P: string): string {
  return `
.${P}-wrapper {
  display: flex;
  flex-direction: column;
  width: 100%;
  min-height: ${sv(48)};
}
.${P}-wrapper.${P}-type-C .${P}-input:focus-visible,
.${P}-wrapper.${P}-type-C .${P}-button:focus-visible {
  outline: none;
}
.${P}-form {
  display: flex;
  flex-direction: column;
  width: 100%;
}
.${P}-fields {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
}
.${P}-field-group {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
}
.${P}-field-label {
  white-space: nowrap;
  color: var(--${P}-label-text-color);
}
.${P}-input {
  width: 100%;
  box-sizing: border-box;
  outline: none;
  -webkit-tap-highlight-color: transparent;
  background-color: var(--${P}-input-color);
  color: var(--${P}-input-text-color);
  border-color: var(--${P}-input-border-color);
  transition: color 250ms, border-color 250ms, background-color 250ms;
}
.${P}-input::placeholder {
  color: var(--${P}-placeholder-color);
  opacity: 1;
  transition: color 250ms, opacity 250ms;
}
.${P}-input:hover {
  background-color: var(--${P}-hover-input-color, var(--${P}-input-color));
  color: var(--${P}-hover-input-text-color, var(--${P}-input-text-color));
  border-color: var(--${P}-hover-input-border-color, var(--${P}-input-border-color));
}
.${P}-wrapper.${P}-state-hover .${P}-input {
  background-color: var(--${P}-hover-input-color, var(--${P}-input-color));
  color: var(--${P}-hover-input-text-color, var(--${P}-input-text-color));
  border-color: var(--${P}-hover-input-border-color, var(--${P}-input-border-color));
}
.${P}-input:focus,
.${P}-input:focus-visible,
.${P}-wrapper.${P}-state-focus .${P}-input {
  background-color: var(--${P}-focus-input-color, var(--${P}-input-color));
  color: var(--${P}-focus-input-text-color, var(--${P}-input-text-color));
  border-color: var(--${P}-focus-input-border-color, var(--${P}-input-border-color));
}
.${P}-input[data-filled="true"] {
  background-color: var(--${P}-filled-input-color, var(--${P}-input-color));
  color: var(--${P}-filled-input-text-color, var(--${P}-input-text-color));
  border-color: var(--${P}-filled-input-border-color, var(--${P}-input-border-color));
}
.${P}-wrapper.${P}-state-filled .${P}-button {
  background-color: var(--${P}-filled-button-color, var(--${P}-button-color));
  color: var(--${P}-filled-button-text-color, var(--${P}-button-text-color));
  border-color: var(--${P}-filled-button-border-color, var(--${P}-button-border-color));
}
.${P}-wrapper.${P}-state-success .${P}-input,
.${P}-wrapper.${P}-state-success .${P}-button {
  pointer-events: none;
}
.${P}-wrapper.${P}-state-error .${P}-input {
}
.${P}-input[data-field-type="textarea"] {
  resize: vertical;
}
.${P}-input[data-field-type="date"][data-filled="false"],
.${P}-input[data-field-type="select"][data-filled="false"] {
  color: var(--${P}-placeholder-color);
}
.${P}-input[data-field-type="date"] {
  appearance: none;
  -webkit-appearance: none;
  position: relative;
  display: flex;
  align-items: center;
  min-width: 0;
  cursor: pointer;
}
.${P}-input[data-field-type="date"]::-webkit-calendar-picker-indicator {
  position: absolute;
  inset: 0;
  width: auto;
  height: auto;
  margin: 0;
  padding: 0;
  opacity: 0;
  cursor: pointer;
}
.${P}-input[data-field-type="date"]::-webkit-datetime-edit {
  line-height: normal;
}
.${P}-input[data-field-type="date"]::-webkit-date-and-time-value {
  text-align: left;
}
.${P}-input[data-field-type="select"] {
  appearance: none;
  -webkit-appearance: none;
  cursor: pointer;
}
.${P}-input[data-field-type="select"],
.${P}-input[data-field-type="date"] {
  padding-right: calc(var(--${P}-icon-pad-right, 0px) + 1.25em) !important;
}
.${P}-input[data-field-type="select"] option {
  color: var(--${P}-input-text-color);
  background-color: var(--${P}-input-color);
}
.${P}-icon-wrap {
  position: relative;
  display: block;
  width: 100%;
}
.${P}-icon-wrap::after {
  content: "";
  position: absolute;
  top: 50%;
  right: var(--${P}-icon-pad-right, 0px);
  width: 1em;
  height: 1em;
  transform: translateY(-50%);
  pointer-events: none;
  background: var(--${P}-icon-color, currentColor);
  -webkit-mask: ${CHEVRON_ICON} center / contain no-repeat;
  mask: ${CHEVRON_ICON} center / contain no-repeat;
}
.${P}-icon-wrap[data-icon="calendar"]::after {
  -webkit-mask-image: ${CALENDAR_ICON};
  mask-image: ${CALENDAR_ICON};
}
.${P}-input:disabled {
  cursor: not-allowed;
}
.${P}-button {
  cursor: pointer;
  white-space: nowrap;
  box-sizing: border-box;
  outline: none;
  background-color: var(--${P}-button-color);
  color: var(--${P}-button-text-color);
  border-color: var(--${P}-button-border-color);
  transition: color 250ms, background-color 250ms, border-color 250ms;
}
.${P}-button:hover {
  background-color: var(--${P}-hover-button-color, var(--${P}-button-color));
  color: var(--${P}-hover-button-text-color, var(--${P}-button-text-color));
  border-color: var(--${P}-hover-button-border-color, var(--${P}-button-border-color));
}
.${P}-wrapper.${P}-state-hover .${P}-button {
  background-color: var(--${P}-hover-button-color, var(--${P}-button-color));
  color: var(--${P}-hover-button-text-color, var(--${P}-button-text-color));
  border-color: var(--${P}-hover-button-border-color, var(--${P}-button-border-color));
}
.${P}-button:focus,
.${P}-button:focus-visible,
.${P}-wrapper.${P}-state-focus .${P}-button {
  background-color: var(--${P}-focus-button-color, var(--${P}-button-color));
  color: var(--${P}-focus-button-text-color, var(--${P}-button-text-color));
  border-color: var(--${P}-focus-button-border-color, var(--${P}-button-border-color));
}
.${P}-input:focus-visible,
.${P}-wrapper.${P}-state-focus .${P}-input {
  outline: none;
}
.${P}-button:focus-visible,
.${P}-wrapper.${P}-state-focus .${P}-button {
  outline: none;
}
.${P}-success {
  margin-top: ${sv(8)};
  color: var(--${P}-success-success-color, var(--${P}-success-color));
}
.${P}-error {
  margin-top: ${sv(8)};
  color: var(--${P}-error-error-color, var(--${P}-error-color));
}
.${P}-overlay-anchor {
  position: relative;
  height: auto;
}
.${P}-control {
  position: relative;
  z-index: 2;
  width: 100%;
}
.${P}-control::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  min-height: 20px;
  pointer-events: auto;
  z-index: 10;
}
`;
}

type FormProps = {
  settings: FormSettings;
  content?: unknown;
  isEditor?: boolean;
  isEditMode?: boolean;
  isPreviewMode?: boolean;
  activeEvent: string | undefined;
  onUpdateSettings?: (settings: FormSettings) => void;
} & CommonComponentProps;

export function Form({ settings, isEditor, isEditMode, isPreviewMode, metadata, activeEvent }: FormProps) {
  const showControls = Boolean(isEditMode);
  const canSubmit = (isPreviewMode && isEditor) || !isEditor;
  const { prefix: P } = useScopedStyles();
  const {
    type = 'A',
    fieldsToShow = 2,
    textareaRows = 1,
    fields: storedFields = [],
    buttonLabel,
    gap,
    fieldsGap,
    labelGap = DEFAULT_LABEL_GAP,
    buttonCorners,
    buttonStroke,
    buttonPadding,
    isButtonFullWidth,
    inputCorners,
    inputStroke,
    inputPadding,
    inputColor,
    inputTextColor,
    inputBorderColor,
    placeholderColor,
    iconColor,
    buttonColor,
    buttonTextColor,
    buttonBorderColor,
    labelTextColor,
    successColor,
    errorColor,
    fontFamily,
    inputFontSettings,
    inputFontSize,
    inputLineHeight,
    inputLetterSpacing,
    inputWordSpacing,
    inputTextAppearance,
    buttonFontSettings,
    buttonFontSize,
    buttonLineHeight,
    buttonLetterSpacing,
    buttonWordSpacing,
    buttonTextAppearance,
    labelFontSettings,
    labelFontSize,
    labelLineHeight,
    labelLetterSpacing,
    labelWordSpacing,
    labelTextAppearance,
    statusFontSettings,
    statusFontSize,
    statusLineHeight,
    statusLetterSpacing,
    statusWordSpacing,
    statusTextAppearance,
    successMessage,
    errorMessage: errorMessageText,
    stateOverrides,
  } = settings;

  const showLabels = type === 'B';
  const fields = storedFields.length >= defaultFieldsItems.length
    ? storedFields
    : [...storedFields, ...defaultFieldsItems.slice(storedFields.length)];
  const visibleFields = fields.slice(0, Math.min(fieldsToShow, fields.length));

  const resolvedInputTextStyle: TextStyles = {
    fontSettings: {
      fontFamily,
      fontWeight: inputFontSettings?.fontWeight ?? 400,
      fontStyle: inputFontSettings?.fontStyle ?? 'normal',
    },
    fontSize: inputFontSize ?? 0.01,
    lineHeight: inputLineHeight,
    letterSpacing: inputLetterSpacing ?? 0,
    wordSpacing: inputWordSpacing ?? 0,
    textAppearance: inputTextAppearance,
    color: inputTextColor,
  };
  const inputTypographyCss = omitTextColors(textStylesToCss(resolvedInputTextStyle, isEditor));
  const strokeForInput = scalingValue(inputStroke ?? 0, isEditor);
  const padTop = inputPadding?.top ?? 0;
  const padRight = inputPadding?.right ?? 0;
  const padBottom = inputPadding?.bottom ?? 0;
  const padLeft = inputPadding?.left ?? 0;
  const getInputHeight = (rows: number) => scalingValue(
    (inputLineHeight ?? inputFontSize ?? 0.01) * rows +
      padTop +
      padBottom +
      (type === 'C' ? (inputStroke ?? 0) : (inputStroke ?? 0) * 2),
    isEditor,
  );
  const inputBaseHeight = getInputHeight(1);
  const textareaHeight = getInputHeight(Math.max(1, textareaRows));
  const inputFieldCss = {
    ...inputTypographyCss,
    borderStyle: 'solid',
    borderRadius: type === 'C' ? 0 : scalingValue(inputCorners ?? 0, isEditor),
    ...(type === 'C'
      ? {
          borderTopWidth: 0,
          borderRightWidth: 0,
          borderBottomWidth: strokeForInput,
          borderLeftWidth: 0,
        }
      : { borderWidth: strokeForInput }),
    paddingTop: scalingValue(padTop, isEditor),
    paddingRight: scalingValue(padRight, isEditor),
    paddingBottom: scalingValue(padBottom, isEditor),
    paddingLeft: scalingValue(padLeft, isEditor),
    height: inputBaseHeight,
    minHeight: inputBaseHeight,
  } as React.CSSProperties;
  const centeredPadding = paddingAroundCenteredText(padTop, padBottom);
  const nativeTextBoxFieldCss = {
    ...inputFieldCss,
    paddingTop: scalingValue(centeredPadding.top, isEditor),
    paddingBottom: scalingValue(centeredPadding.bottom, isEditor),
  } as React.CSSProperties;

  const resolvedButtonTextStyle: TextStyles = {
    fontSettings: {
      fontFamily,
      fontWeight: buttonFontSettings?.fontWeight ?? 400,
      fontStyle: buttonFontSettings?.fontStyle ?? 'normal',
    },
    fontSize: buttonFontSize ?? 0.01,
    lineHeight: buttonLineHeight,
    letterSpacing: buttonLetterSpacing ?? 0,
    wordSpacing: buttonWordSpacing ?? 0,
    textAppearance: buttonTextAppearance,
    color: buttonTextColor,
  };
  const buttonTypographyCss = omitTextColors(textStylesToCss(resolvedButtonTextStyle, isEditor));
  const strokeForButton = scalingValue(buttonStroke ?? 0, isEditor);

  const resolvedLabelTextStyle: TextStyles = {
    fontSettings: {
      fontFamily,
      fontWeight: labelFontSettings?.fontWeight ?? 400,
      fontStyle: labelFontSettings?.fontStyle ?? 'normal',
    },
    fontSize: labelFontSize ?? 0.01,
    lineHeight: labelLineHeight,
    letterSpacing: labelLetterSpacing ?? 0,
    wordSpacing: labelWordSpacing ?? 0,
    textAppearance: labelTextAppearance,
    color: labelTextColor,
  };
  const labelTextCss = textStylesToCss(resolvedLabelTextStyle, isEditor);

  const resolvedStatusTextStyle: TextStyles = {
    fontSettings: {
      fontFamily,
      fontWeight: statusFontSettings?.fontWeight ?? 400,
      fontStyle: statusFontSettings?.fontStyle ?? 'normal',
    },
    fontSize: statusFontSize ?? 0.01,
    lineHeight: statusLineHeight,
    letterSpacing: statusLetterSpacing ?? 0,
    wordSpacing: statusWordSpacing ?? 0,
    textAppearance: statusTextAppearance,
    color: successColor,
  };
  const statusTypographyCss = omitTextColors(textStylesToCss(resolvedStatusTextStyle, isEditor));

  const resolvedPlaceholderColor = placeholderColor?.trim() ? placeholderColor : '#cccccc';
  const colorVars = buildColorVars(P, {
    inputColor,
    inputTextColor,
    inputBorderColor,
    placeholderColor: resolvedPlaceholderColor,
    iconColor: iconColor?.trim() ? iconColor : resolvedPlaceholderColor,
    buttonColor,
    buttonTextColor,
    buttonBorderColor,
    labelTextColor,
    successColor,
    errorColor,
  }, COLOR_VAR_MAP, STATE_KEYS, stateOverrides);

  const [fieldValues, setFieldValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(visibleFields.map((f) => [f.name, '']))
  );
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const displayStatus = activeEvent === 'success' ? 'success'
    : activeEvent === 'error' ? 'error'
    : status;
  const displayError = activeEvent === 'error' ? errorMessageText : errorMessage;
  const isFilledPreview = activeEvent === 'filled';
  const displayValues = useMemo(() => {
    if (!isFilledPreview) return fieldValues;

    let next: Record<string, string> | null = null;
    for (const f of visibleFields) {
      const current = fieldValues[f.name] ?? '';
      if (current.trim().length > 0) continue;
      next = next ?? { ...fieldValues };
      next[f.name] = f.type === 'date'
        ? todayIso()
        : f.type === 'select'
          ? fieldOptions(f)[0]
          : 'Filled';
    }
    return next ?? fieldValues;
  }, [fieldValues, isFilledPreview, visibleFields]);
  const validationErrorMessage =
    displayStatus === 'error'
      ? getFormFieldValidationError(visibleFields, displayValues)
      : null;
  const stateClass = activeEvent && activeEvent !== 'default' ? `${P}-state-${activeEvent}` : '';
  const wrapperStateClasses = `${stateClass}`.trim();

  const submitUrl = metadata?.submitUrl as string | undefined;
  const handleFieldChange = (name: string, value: string) => {
    setFieldValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;

    const payload = Object.fromEntries(
      visibleFields.map((f) => [f.name, fieldValues[f.name]?.trim() ?? '']).filter(([, v]) => v)
    );
    if (!submitUrl) {
      setStatus('error');
      setErrorMessage('No integrations were found for this form.');
      return;
    }
    if (Object.keys(payload).length === 0) return;

    const validationError = getFormFieldValidationError(visibleFields, fieldValues);
    if (validationError) {
      setStatus('error');
      setErrorMessage(validationError);
      return;
    }

    setStatus('submitting');
    setErrorMessage(null);

    try {
      const res = await fetch(submitUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || `Request failed: ${res.status}`);
      }

      setStatus('success');
      setFieldValues(Object.fromEntries(visibleFields.map((f) => [f.name, ''])));
    } catch (err) {
      setStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'Something went wrong');
    }
  };

  const renderFieldControl = (field: FormFieldItem) => {
    const value = displayValues[field.name] ?? '';
    const common = {
      name: field.name,
      value,
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
        handleFieldChange(field.name, e.target.value),
      className: `${P}-input`,
      style: NATIVE_TEXT_BOX_TYPES.includes(field.type) ? nativeTextBoxFieldCss : inputFieldCss,
      'data-filled': isFilledPreview || value.trim().length > 0,
    };
    const required = field.isRequired ?? field.type === 'email';

    const iconWrapStyle = { fontSize: inputFieldCss.fontSize, ['--' + P + '-icon-pad-right']: inputFieldCss.paddingRight } as React.CSSProperties;

    switch (field.type) {
      case 'select':
        return (
          <span className={`${P}-icon-wrap`} data-icon="chevron" style={iconWrapStyle}>
            <select {...common} required={required} data-field-type="select">
              <option value="" disabled>{field.placeholder}</option>
              {fieldOptions(field).map((option, i) => (
                <option key={i} value={option}>{option}</option>
              ))}
            </select>
          </span>
        );
      case 'date':
        return (
          <span className={`${P}-icon-wrap`} data-icon="calendar" style={iconWrapStyle}>
            <input
              {...common}
              type="date"
              autoComplete="off"
              required={required}
              aria-label={field.label || field.placeholder || field.name}
              data-field-type="date"
            />
          </span>
        );
      case 'textarea':
        return (
          <textarea
            {...common}
            autoComplete="off"
            placeholder={field.placeholder}
            style={{ ...inputFieldCss, height: textareaHeight, minHeight: textareaHeight }}
            rows={textareaRows}
            data-field-type="textarea"
          />
        );
      default:
        return (
          <input
            {...common}
            type={field.type === 'phone' ? 'tel' : field.type === 'email' ? 'email' : 'text'}
            autoComplete="off"
            placeholder={field.placeholder}
            required={required}
          />
        );
    }
  };

  return (
    <div className={`${P}-wrapper ${P}-type-${type} ${wrapperStateClasses}`.trim()} style={colorVars}>
      <style dangerouslySetInnerHTML={{ __html: getCSS(P) }} />
      <form
        onSubmit={handleSubmit}
        className={`${P}-form`}
      >
        <div className={`${P}-fields`}>
          {visibleFields.map((field, index) => (
            <React.Fragment key={index}>
              {index > 0 && (
                <div
                  data-controls={showControls ? 'fieldsGap' : undefined}
                  className={showControls ? `${P}-control` : undefined}
                  style={{ height: scalingValue(fieldsGap ?? 0, isEditor) }}
                />
              )}
              <div className={`${P}-field-group`}>
                {showLabels && (
                  <>
                    <span className={`${P}-field-label`} style={labelTextCss ? { ...labelTextCss, lineHeight: labelTextCss.fontSize } : undefined}>
                      {field.label || field.name}
                    </span>
                    <div
                      data-controls={showControls ? 'labelGap' : undefined}
                      className={showControls ? `${P}-control` : undefined}
                      style={{ height: scalingValue(labelGap, isEditor) }}
                    />
                  </>
                )}
                {renderFieldControl(field)}
              </div>
            </React.Fragment>
          ))}
        </div>
        <div
          data-controls={showControls ? 'gap' : undefined}
          className={showControls ? `${P}-control` : undefined}
          style={{ height: scalingValue(gap ?? 0, isEditor) }}
        />
        <div className={`${P}-overlay-anchor`}>
          <button
            type={canSubmit ? 'submit' : 'button'}
            className={`${P}-button`}
            style={{
              borderStyle: 'solid',
              borderRadius: scalingValue(buttonCorners ?? 0, isEditor),
              borderWidth: strokeForButton,
              paddingTop: scalingValue(buttonPadding?.top ?? 0, isEditor),
              paddingRight: scalingValue(buttonPadding?.right ?? 0, isEditor),
              paddingBottom: scalingValue(buttonPadding?.bottom ?? 0, isEditor),
              paddingLeft: scalingValue(buttonPadding?.left ?? 0, isEditor),
              pointerEvents: canSubmit ? 'auto' : undefined,
              ...buttonTypographyCss,
              ...(isButtonFullWidth
                ? {
                  width: '100%',
                  textAlign: 'center',
                  whiteSpace: 'normal',
                }
                : {}),
            }}
          >
            <span
              className={`${P}-overlay-anchor`}
              style={isButtonFullWidth
                ? {
                  display: 'inline-block',
                  maxWidth: '100%',
                  whiteSpace: 'normal',
                  textAlign: 'center',
                }
                : undefined}
            >
              {status === 'submitting' ? '...' : buttonLabel}
            </span>
          </button>
        </div>
      </form>
      {displayStatus === 'success' && (
        <p
          className={`${P}-success`}
          style={{ ...statusTypographyCss }}
        >
          {successMessage}
        </p>
      )}
      {displayStatus === 'error' && (
        <p
          className={`${P}-error`}
          style={{ ...statusTypographyCss }}
          role="alert"
        >
          {validationErrorMessage ?? displayError ?? errorMessageText}
        </p>
      )}
    </div>
  );
}

export type FormFieldType = 'text' | 'textarea' | 'phone' | 'email' | 'date' | 'select';

export type FormFieldItem = {
  name: string;
  type: FormFieldType;
  placeholder: string;
  label?: string;
  isRequired?: boolean;
  error?: string;
  options?: string[];
};

type Padding = {
  top?: number;
  right?: number;
  bottom?: number;
  left?: number;
};

type ColorKeys =
  | 'inputColor'
  | 'inputTextColor'
  | 'inputBorderColor'
  | 'placeholderColor'
  | 'iconColor'
  | 'buttonColor'
  | 'buttonTextColor'
  | 'buttonBorderColor'
  | 'labelTextColor'
  | 'successColor'
  | 'errorColor';

type StateColorOverrides = Partial<Record<ColorKeys, string>>;

type FormSettings = {
  type: 'A' | 'B' | 'C';
  fontFamily: string;
  fieldsToShow: number;
  textareaRows?: number;
  fields: FormFieldItem[];
  buttonLabel?: string;
  gap?: number;
  fieldsGap?: number;
  labelGap?: number;
  inputFontSettings?: { fontWeight: number; fontStyle: string };
  inputFontSize?: number;
  inputLineHeight?: number;
  inputLetterSpacing?: number;
  inputWordSpacing?: number;
  inputTextAppearance?: TextStyles['textAppearance'];
  buttonFontSettings?: { fontWeight: number; fontStyle: string };
  buttonFontSize?: number;
  buttonLineHeight?: number;
  buttonLetterSpacing?: number;
  buttonWordSpacing?: number;
  buttonTextAppearance?: TextStyles['textAppearance'];
  labelFontSettings?: { fontWeight: number; fontStyle: string };
  labelFontSize?: number;
  labelLineHeight?: number;
  labelLetterSpacing?: number;
  labelWordSpacing?: number;
  labelTextAppearance?: TextStyles['textAppearance'];
  statusFontSettings?: { fontWeight: number; fontStyle: string };
  statusFontSize?: number;
  statusLineHeight?: number;
  statusLetterSpacing?: number;
  statusWordSpacing?: number;
  statusTextAppearance?: TextStyles['textAppearance'];
  buttonCorners?: number;
  buttonStroke?: number;
  buttonPadding?: Padding;
  isButtonFullWidth?: boolean;
  inputCorners?: number;
  inputStroke?: number;
  inputPadding?: Padding;
  inputColor: string;
  inputTextColor: string;
  inputBorderColor: string;
  buttonColor: string;
  buttonTextColor: string;
  buttonBorderColor: string;
  placeholderColor: string;
  iconColor?: string;
  labelTextColor: string;
  successColor: string;
  errorColor: string;
  successMessage: string;
  errorMessage: string;
  stateOverrides?: Record<string, StateColorOverrides>;
};

const COLOR_VAR_MAP: Record<ColorKeys, string> = {
  inputColor: 'input-color',
  inputTextColor: 'input-text-color',
  inputBorderColor: 'input-border-color',
  placeholderColor: 'placeholder-color',
  iconColor: 'icon-color',
  buttonColor: 'button-color',
  buttonTextColor: 'button-text-color',
  buttonBorderColor: 'button-border-color',
  labelTextColor: 'label-text-color',
  successColor: 'success-color',
  errorColor: 'error-color',
};

const STATE_KEYS = ['hover', 'focus', 'filled', 'success', 'error'] as const;

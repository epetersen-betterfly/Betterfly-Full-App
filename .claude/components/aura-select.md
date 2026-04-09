# AuraSelect

Single-value dropdown input for choosing from a list of options. Shares visual language with `AuraTextField`, including shared border, label, helper/error/warning/success text, and focus patterns.

**Do not use for:** multi-select scenarios (use a checkbox group), boolean toggles (use `AuraSwitch`), or actions (use `AuraButton`).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Model: `AuraSelectOption<T>`

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `value` | `T` | | The value this option represents |
| `label` | `String` | | Display text shown in the dropdown |
| `enabled` | `bool` | `true` | Whether this option is selectable |

### Enum: `AuraSelectSize`

| Value | Height | Use Case |
|-------|--------|----------|
| `medium` | 48 px | Standard forms, settings, filter dropdowns |
| `small` | 32 px | Compact filter bars, inline selects, dense layouts |

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `options` | `List<AuraSelectOption<T>>` | | Yes | The list of selectable options |
| `value` | `T?` | `null` | No | Currently selected value, or `null` for unselected |
| `onChanged` | `ValueChanged<T?>?` | `null` | No | Selection callback. Pass `null` to disable. |
| `label` | `String?` | `null` | No | Label text above the select |
| `hint` | `String?` | `null` | No | Placeholder when no option is selected |
| `helperText` | `String?` | `null` | No | Helper text below the select (hidden during validation) |
| `errorText` | `String?` | `null` | No | Error message. Red border, filled error icon, red text. |
| `warningText` | `String?` | `null` | No | Warning message. Amber border, filled warning icon, amber text. |
| `successText` | `String?` | `null` | No | Success message. Green border, filled success icon, green text. |
| `enabled` | `bool` | `true` | No | Whether the select is interactive |
| `size` | `AuraSelectSize` | `.medium` | No | Controls trigger height |
| `onDark` | `bool` | `false` | No | Set `true` on dark surfaces for correct color mapping |
| `semanticLabel` | `String?` | `null` | No | Screen reader label; falls back to `label` |

Validation priority: error > warning > success > helperText. Only the highest-priority message is shown.

## Design Tokens (Internals)

### Color Resolution

| Element | Light Token | Dark Token |
|---------|-------------|------------|
| **Trigger fill (enabled)** | `AuraColors.surfaceSunken` | `AuraColors.alphaWhite10` |
| **Trigger fill (disabled)** | `AuraColors.surfaceDisabled` | `AuraColors.stateDisabledDarkBg` |
| **Border (rest)** | `Colors.transparent` | `Colors.transparent` |
| **Border (focused/open)** | `AuraColors.interactivePrimaryDefault` | `AuraColors.alphaWhite60` |
| **Border (error)** | `AuraColors.statusErrorStrong` | `AuraColors.statusErrorDefault` |
| **Border (warning)** | `AuraColors.statusWarningStrong` | `AuraColors.statusWarningDefault` |
| **Border (success)** | `AuraColors.statusSuccessStrong` | `AuraColors.statusSuccessDefault` |
| **Text (selected)** | `AuraColors.textPrimary` | `AuraColors.textInverse` |
| **Text (hint/disabled)** | `AuraColors.textDisabled` | `AuraColors.stateDisabledDarkFg` |
| **Chevron (closed)** | `AuraColors.iconSecondary` | `AuraColors.iconInverse` |
| **Chevron (open)** | `AuraColors.iconPrimary` | `AuraColors.iconInverse` |
| **Chevron (disabled)** | `AuraColors.iconDisabled` | `AuraColors.stateDisabledDarkFg` |
| **Label** | `AuraColors.textSecondary` | `AuraColors.textInverseSubtle` |
| **Helper** | `AuraColors.textSecondary` | `AuraColors.textInverseSubtle` |
| **Validation helper** | Same as validation border color | Same as validation border color |
| **Dropdown bg** | `AuraColors.surfaceRaised` | `alphaBlend(alphaWhite10, surfaceInverse)` |
| **Dropdown border** | None | `AuraColors.alphaWhite10` |
| **Selected option bg** | `AuraColors.surfaceSelected` | `AuraColors.alphaWhite10` |
| **Selected checkmark** | `AuraColors.interactivePrimaryDefault` | `AuraColors.alphaWhite60` |

Typography: label uses `AuraTextStyles.labelMd`, trigger/options use `AuraTextStyles.paragraphRegular`, helper uses `AuraTextStyles.paragraphSmall`. All with color overrides.

### Spacing, Icons, and Motion

| Token | Value | Usage |
|-------|-------|-------|
| `AuraSpacing.heightMd` | 48 px | Trigger height (medium) |
| `AuraSpacing.heightSm` | 36 px | Trigger height (small) |
| `AuraSpacing.radiusFull` | 100 px | Trigger pill border radius |
| `AuraSpacing.radiusLg` | 20 px | Dropdown border radius |
| `AuraSpacing.radiusMd` | 12 px | Option tile border radius |
| `AuraSpacing.borderWidthDefault` | 1 px | Border stroke width |
| `AuraSpacing.space4` | 4 px | Dropdown offset, option padding |
| `AuraSpacing.space6` | 6 px | Label-to-trigger and trigger-to-helper gap |
| `AuraSpacing.space8` | 8 px | Validation icon to chevron gap |
| `AuraSpacing.space12` | 12 px | Option horizontal padding |
| `AuraSpacing.space16` | 16 px | Trigger horizontal padding, label left offset |
| `AuraSpacing.iconXs` | 12 px | Validation icon size |
| `AuraSpacing.iconSm` | 16 px | Chevron and checkmark icon size |
| `AuraIcons.expandDown` | | Chevron (rotates 180 deg when open) |
| `AuraIcons.success` | | Checkmark on selected option |
| `AuraIcons.errorFilled` | | Validation icon (error) |
| `AuraIcons.warningFilled` | | Validation icon (warning) |
| `AuraIcons.successFilled` | | Validation icon (success) |
| `AuraMotion.durationFast` | 100 ms | Trigger animation, chevron rotation, press opacity |
| `AuraMotion.easeInOut` | | Trigger `AnimatedContainer` curve |
| `AuraOpacity.pressedFeedback` | 0.65 | Option tile tap feedback |
| `AuraShadows.subtle` | | Trigger shadow (enabled) |
| `AuraShadows.xs` | | Trigger shadow (disabled) |
| `AuraShadows.medium` | | Dropdown shadow |

## Widget Tree

```
Column (min, start)
 ├─ [if label] Padding → Text (labelMd)
 ├─ [if label] SizedBox(space6)
 ├─ Semantics (button, enabled, label)
 │   └─ CompositedTransformTarget → Material → InkWell → Focus
 │       └─ AnimatedContainer (height, padding, decoration)
 │           └─ Row
 │               ├─ Expanded → Text (selected label or hint)
 │               ├─ [if validation] Icon (validationIcon, iconXs) + SizedBox(space8)
 │               └─ AnimatedRotation → Icon (expandDown, iconSm)
 ├─ [if helper] SizedBox(space6)
 └─ [if helper] Padding → Text (paragraphSmall)
```

Dropdown (via `Overlay` + `CompositedTransformFollower`, offset `space4` below):

```
GestureDetector (dismiss barrier) → Container (triggerWidth, max 5*heightMd)
 └─ ClipRRect(radiusLg) → SingleChildScrollView → Column
     └─ _SelectOptionTile * N → Semantics(selected, enabled)
         └─ Container(radiusMd) → Row [Text, if selected: Icon(success)]
```

Key details: dropdown anchors via `CompositedTransformFollower`, scrolls after 5 options, option tiles use `GestureDetector` + `AnimatedOpacity` for press feedback, focus loss auto-closes.

## Usage Examples

### Basic select

```dart
AuraSelect<String>(
  label: 'Country',
  hint: 'Choose a country',
  options: [
    AuraSelectOption(value: 'cl', label: 'Chile'),
    AuraSelectOption(value: 'br', label: 'Brazil'),
  ],
  value: selectedCountry,
  onChanged: (v) => setState(() => selectedCountry = v),
)
```

### Small size

```dart
AuraSelect<String>(
  label: 'Sort by',
  size: AuraSelectSize.small,
  options: sortOptions,
  value: selectedSort,
  onChanged: (v) => setState(() => selectedSort = v),
)
```

### With error validation

```dart
AuraSelect<String>(
  label: 'Department',
  options: departments,
  value: selectedDept,
  errorText: selectedDept == null ? 'Required field' : null,
  onChanged: (v) => setState(() => selectedDept = v),
)
```

### On a dark surface

```dart
AuraSelect<String>(
  label: 'Theme',
  options: themeOptions,
  value: selectedTheme,
  onDark: true,
  onChanged: (v) => setState(() => selectedTheme = v),
)
```

### Disabled select

```dart
AuraSelect<String>(
  label: 'Region',
  hint: 'Not available',
  options: regions,
  value: null,
  onChanged: null,
)
```

### With disabled options

```dart
AuraSelect<String>(
  label: 'Plan',
  options: [
    AuraSelectOption(value: 'free', label: 'Free'),
    AuraSelectOption(value: 'pro', label: 'Pro'),
    AuraSelectOption(value: 'enterprise', label: 'Enterprise', enabled: false),
  ],
  value: selectedPlan,
  onChanged: (v) => setState(() => selectedPlan = v),
)
```

## Accessibility

- Trigger wrapped in `Semantics(button: true, enabled: ..., excludeSemantics: true)`.
- `semanticLabel` falls back to `label`. Provide a custom label when the label is absent or ambiguous.
- Each option tile uses `Semantics(selected: ..., enabled: ...)`.
- Focus managed via `FocusNode`; dropdown closes on focus loss.
- Medium (48 px) meets minimum touch target. Small (32 px) is below 48 px, acceptable in compact layouts.
- Validation pairs colored borders with filled icons and text, never relying on color alone.

## Do / Don't

| Do | Don't |
|----|-------|
| Use for single-value selection from a predefined list | Use for free-text input (use `AuraTextField`) |
| Set `onDark: true` on dark surfaces | Rely on `onDark` for full theme switching |
| Provide `semanticLabel` when `label` is absent | Leave both `label` and `semanticLabel` empty |
| Use validation props for form feedback | Build custom validation UI outside the component |
| Disable individual options via `AuraSelectOption(enabled: false)` | Hide unavailable options without explanation |
| Pass `onChanged: null` to disable | Wrap in `IgnorePointer` or `AbsorbPointer` |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraTextField` | Free-text input, search fields |
| `AuraCheckbox` | Multi-select scenarios, boolean toggles |
| `AuraSwitch` | On/off binary toggles |
| `AuraChip` | Lightweight inline filter selections |
| `AuraRadioButton` | Small sets (2-4 options) visible without a dropdown |

# AuraCheckbox

A checkbox with an optional label supporting checked, unchecked, and indeterminate states. Offers three visual styles: standard inline, opaque tile, and translucent glass tile. Use for forms, settings, consent toggles, onboarding multi-select, and survey questions.

**Do not use for:** mutually exclusive choices (use `AuraRadio`), on/off toggles (use `AuraSwitch`), or multi-select tags (use `AuraChipGroup`).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Enum: `AuraCheckboxStyle`

| Value | Description | Use Case |
|-------|-------------|----------|
| `standard` | Inline checkbox with optional label | Forms, settings, consent toggles |
| `tile` | Card-style rounded container with label | Onboarding flows, prominent multi-select |
| `tileGlass` | Translucent tile for layered surfaces | Hero imagery overlays, glassmorphism layouts |

### Enum: `AuraCheckboxIndicatorPosition`

| Value | Description | Use Case |
|-------|-------------|----------|
| `leading` | Checkbox before the label | Standard form controls, consent checkboxes |
| `trailing` | Checkbox after the label | Selection lists where labels are primary |

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `value` | `bool?` | | Yes | `true` = checked, `false` = unchecked, `null` = indeterminate |
| `onChanged` | `ValueChanged<bool?>?` | `null` | No | Tap handler. Pass `null` to render disabled. |
| `label` | `String?` | `null` | No | Text label beside the checkbox |
| `tristate` | `bool` | `false` | No | Enables indeterminate state cycling |
| `style` | `AuraCheckboxStyle` | `.standard` | No | Visual style variant |
| `indicatorPosition` | `AuraCheckboxIndicatorPosition` | `.leading` | No | Checkbox position relative to label |
| `onDark` | `bool` | `false` | No | Set `true` on dark surfaces for correct token resolution |
| `subtitle` | `String?` | `null` | No | Subtitle below label (tile/tileGlass only) |
| `leading` | `Widget?` | `null` | No | Leading widget before label (tile/tileGlass only) |
| `semanticLabel` | `String?` | `null` | No | Screen reader label; falls back to `label` |
| `helperText` | `String?` | `null` | No | Helper text below the checkbox |
| `errorText` | `String?` | `null` | No | Error message (highest validation priority) |
| `warningText` | `String?` | `null` | No | Warning message (overridden by error) |
| `successText` | `String?` | `null` | No | Success message (overridden by error and warning) |

## Design Tokens (Internals)

### Indicator Fill and Border

The 24x24 indicator box resolves fill and border color based on state, surface tone, and style:

| Condition | Fill Token | Border Token |
|-----------|-----------|--------------|
| Unchecked, light | `transparent` | `AuraColors.borderDefault` |
| Unchecked, dark | `transparent` | `AuraColors.alphaWhite20` |
| Unchecked, glass light | `transparent` | `AuraColors.borderStrong` |
| Checked/indeterminate, light | `AuraColors.interactivePrimaryDefault` | `AuraColors.interactivePrimaryDefault` |
| Checked/indeterminate, dark | `AuraColors.alphaWhite60` | `AuraColors.alphaWhite60` |
| Checked/indeterminate, glass dark | `AuraColors.interactivePrimaryDefault` | `AuraColors.interactivePrimaryDefault` |
| Disabled + checked, light | `AuraColors.surfaceDisabled` | `AuraColors.borderDisabled` |
| Disabled + checked, dark | `AuraColors.stateDisabledDarkBg` | `AuraColors.stateDisabledDarkBorder` |
| Focused, light | (unchanged) | `AuraColors.interactivePrimaryDefault` |
| Focused, dark | (unchanged) | `AuraColors.alphaWhite60` |

### Icon Color

| Condition | Token |
|-----------|-------|
| Enabled, light | `AuraColors.interactivePrimaryOnDefault` |
| Enabled, dark | `AuraColors.interactivePrimaryDefault` |
| Enabled, glass dark | `AuraColors.interactivePrimaryOnDefault` |
| Disabled | `AuraColors.textOnDisabled` |

### Label Color

| Condition | Token |
|-----------|-------|
| Enabled, light | `AuraColors.textPrimary` |
| Enabled, dark | `AuraColors.textInverse` |
| Disabled, light | `AuraColors.textDisabled` |
| Disabled, dark | `AuraColors.stateDisabledDarkFg` |

### Tile Container

| Condition | Background | Border |
|-----------|-----------|--------|
| Inactive, light | `AuraColors.surfaceRaised` | `AuraColors.borderSubtle` |
| Inactive, dark | `AuraColors.alphaWhite10` | `AuraColors.alphaWhite10` |
| Active, light | `AuraColors.surfaceSecondary` | `AuraColors.borderSubtle` |
| Active, dark | `AuraColors.alphaWhite20` | `AuraColors.alphaWhite10` |
| Glass inactive, light | `AuraColors.sand950Alpha10` | `AuraColors.borderSubtle` |
| Glass inactive, dark | `AuraColors.alphaWhite10` | `AuraColors.alphaWhite10` |
| Glass active, light | `AuraGradients.tileGlassLight` | `AuraColors.borderSubtle` |
| Glass active, dark | `AuraGradients.tileGlassDark` | `AuraColors.alphaWhite10` |
| Disabled, light | `AuraColors.surfaceDisabled` | `AuraColors.borderDisabled` |
| Disabled, dark | `AuraColors.stateDisabledDarkBg` | `AuraColors.stateDisabledDarkBorder` |

### Validation Helper Text

Priority order: error > warning > success > helper.

| State | Token (light) | Token (dark) |
|-------|--------------|-------------|
| Error | `AuraColors.statusErrorStrong` | `AuraColors.statusErrorDefault` |
| Warning | `AuraColors.statusWarningStrong` | `AuraColors.statusWarningDefault` |
| Success | `AuraColors.statusSuccessStrong` | `AuraColors.statusSuccessDefault` |
| Helper (enabled) | `AuraColors.textSecondary` | `AuraColors.textInverseSubtle` |
| Helper (disabled) | `AuraColors.textDisabled` | `AuraColors.stateDisabledDarkFg` |

### Typography

| Context | Token | Font | Weight | Size | Line Height |
|---------|-------|------|--------|------|-------------|
| Label | `AuraTextStyles.paragraphRegular` | Inter | 400 | 16 px | 140% |
| Subtitle / helper | `AuraTextStyles.paragraphSmall` | Inter | 400 | 14 px | 140% |

### Spacing and Sizing

| Token | Value | Usage |
|-------|-------|-------|
| `AuraSpacing.space48` | 48 px | Touch target size (standard mode) |
| `AuraSpacing.space24` | 24 px | Checkbox indicator box size |
| `AuraSpacing.space16` | 16 px | Tile horizontal padding |
| `AuraSpacing.space12` | 12 px | Tile vertical padding, gap between tile children |
| `AuraSpacing.space6` | 6 px | Gap between main row and helper text |
| `AuraSpacing.space4` | 4 px | Gap between label and subtitle |
| `AuraSpacing.iconSm` | 16 px | Check and minus icon size |
| `AuraSpacing.radiusXs` | 6 px | Indicator corner radius |
| `AuraSpacing.radiusXxl` | 32 px | Tile container corner radius |
| `AuraSpacing.borderWidthDefault` | 1 px | All border widths |

### Motion

| Token | Value | Usage |
|-------|-------|-------|
| `AuraMotion.durationFast` | 100 ms | Indicator fill and press opacity transitions |
| `AuraMotion.easeInOut` | ease-in-out | Indicator animation curve |
| `AuraOpacity.pressedFeedback` | 0.65 | Opacity dim on tap (iOS-style feedback) |

## Widget Tree

### Standard (no label)

```
Semantics (label, checked, enabled, excludeSemantics)
 └─ Focus (focusNode)
     └─ GestureDetector
         └─ AnimatedOpacity (pressedFeedback)
             └─ SizedBox (48x48 touch target)
                 └─ Center
                     └─ AnimatedContainer (24x24 indicator)
                         └─ [if checked] Icon (check, iconSm)
                         └─ [if indeterminate] Icon (remove, iconSm)
```

### Standard (with label)

```
GestureDetector
 └─ AnimatedOpacity (pressedFeedback)
     └─ Row (mainAxisSize: min)
         ├─ Semantics → Focus → SizedBox(48x48) → Center → AnimatedContainer(24x24)
         └─ Flexible → Text (label, paragraphRegular)
```

Order flips when `indicatorPosition` is `trailing`.

### Tile

```
Semantics (label, checked, enabled, excludeSemantics)
 └─ Focus (focusNode)
     └─ GestureDetector
         └─ AnimatedOpacity (pressedFeedback)
             └─ Container (ShapeDecoration, ContinuousRectangleBorder, radiusXxl)
                 └─ Padding (h:16, v:12 or 16)
                     └─ Row
                         ├─ AnimatedContainer (24x24 indicator)
                         ├─ SizedBox (12 gap)
                         ├─ [if leading] Widget + SizedBox(12)
                         └─ Expanded → Column
                             ├─ Text (label, paragraphRegular)
                             └─ [if subtitle] SizedBox(4) + Text (subtitle, paragraphSmall)
```

Tile vertical padding is 16 px when a `leading` widget is present, 12 px otherwise.

## Usage Examples

### Basic checkbox

```dart
AuraCheckbox(
  value: isChecked,
  label: 'I accept the terms',
  onChanged: (v) => setState(() => isChecked = v ?? false),
)
```

### Tristate (indeterminate support)

```dart
AuraCheckbox(
  value: selectionState, // true, false, or null
  tristate: true,
  label: 'Select all',
  onChanged: (v) => setState(() => selectionState = v),
)
```

### Tile style

```dart
AuraCheckbox(
  value: isSelected,
  style: AuraCheckboxStyle.tile,
  label: 'Morning workout',
  subtitle: 'Start your day with energy',
  onChanged: (v) => setState(() => isSelected = v ?? false),
)
```

### Glass tile on dark surface

```dart
AuraCheckbox(
  value: isSelected,
  style: AuraCheckboxStyle.tileGlass,
  label: 'Meditation',
  onDark: true,
  onChanged: (v) => setState(() => isSelected = v ?? false),
)
```

### Trailing indicator position

```dart
AuraCheckbox(
  value: isChecked,
  label: 'Enable notifications',
  indicatorPosition: AuraCheckboxIndicatorPosition.trailing,
  onChanged: (v) => setState(() => isChecked = v ?? false),
)
```

### With validation

```dart
AuraCheckbox(
  value: hasAccepted,
  label: 'Accept terms and conditions',
  errorText: hasAccepted != true ? 'You must accept to continue' : null,
  onChanged: (v) => setState(() => hasAccepted = v ?? false),
)
```

### Disabled

```dart
const AuraCheckbox(
  value: true,
  label: 'Already enrolled',
  onChanged: null, // renders in disabled state
)
```

## Accessibility

- Wraps content in `Semantics(label, checked, enabled, excludeSemantics: true)` for both standard and tile layouts.
- `semanticLabel` falls back to `label`. Provide a custom label when text is ambiguous (e.g., a standalone checkbox with no label should always set `semanticLabel`).
- Disabled state is communicated via `enabled: false` on the Semantics node.
- Standard mode uses a 48x48 `SizedBox` to meet the minimum touch target requirement.
- Tile mode uses the full row as the tap target, exceeding the 48 px minimum.
- The check and minus icons provide non-color state indication, satisfying WCAG color-independence requirements.
- Focus is managed through a dedicated `FocusNode` for keyboard navigation.

## Do / Don't

| Do | Don't |
|----|-------|
| Use `standard` for compact forms and settings | Use `tile` for single-line form fields (use `standard`) |
| Use `tile` or `tileGlass` for prominent multi-select (onboarding, surveys) | Nest checkboxes inside other tappable widgets |
| Set `onDark: true` on dark or image-backed surfaces | Rely on `onDark` for app-wide theming |
| Provide `semanticLabel` when there is no visible `label` | Leave a standalone checkbox without any accessibility label |
| Use `tristate: true` for "select all" patterns | Enable tristate for simple yes/no consent fields |
| Use `errorText` for inline form validation | Build custom validation text outside the component |
| Pass `onChanged: null` to disable | Wrap in `IgnorePointer` or `AbsorbPointer` to disable |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraRadio` | Mutually exclusive single-select choices |
| `AuraSwitch` | On/off toggles where the change takes immediate effect |
| `AuraChipGroup` | Multi-select with tag-style visuals |
| `AuraButton` | Standalone actions, primary/secondary CTAs |
| `AuraListItem` | Tappable rows that may contain a checkbox internally |

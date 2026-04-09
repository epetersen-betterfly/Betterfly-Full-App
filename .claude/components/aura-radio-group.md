# AuraRadioGroup

Single-select radio group for choosing one value from a list of options. Supports three visual styles: standard inline radios, card-style tiles, and translucent glass tiles for layering on imagery or gradients.

**Do not use for:** multi-select (use `AuraCheckbox`), binary toggles (use `AuraSwitch`), or dropdown selection from long lists (use a picker component).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Enum: `AuraRadioStyle`

| Value | Description | Use Case |
|-------|-------------|----------|
| `standard` | Inline radio buttons with labels | Settings forms, simple option lists, compact layouts |
| `tile` | Card-style rounded containers | Onboarding flows, prominent single-select questions, surveys |
| `tileGlass` | Translucent tiles with gradient fills | Onboarding over hero imagery, FTUX screens, glassmorphism layouts |

### Enum: `AuraRadioIndicatorPosition`

| Value | Description | Use Case |
|-------|-------------|----------|
| `leading` | Radio circle before the label | Standard form controls, settings lists |
| `trailing` | Radio circle after the label | Selection lists where labels are primary, onboarding flows |

### AuraRadioOption Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `value` | `T` | | Yes | The value this option represents |
| `label` | `String` | | Yes | Display label shown beside the radio button |
| `enabled` | `bool` | `true` | No | Whether this individual option is enabled |
| `subtitle` | `String?` | `null` | No | Subtitle below the label (tile mode only) |
| `leading` | `Widget?` | `null` | No | Widget before the label, e.g. thumbnail (tile mode only) |

### AuraRadioGroup Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `options` | `List<AuraRadioOption<T>>` | | Yes | The radio options to display |
| `value` | `T?` | `null` | No | Currently selected value |
| `onChanged` | `ValueChanged<T>?` | `null` | No | Selection callback. Pass `null` to disable the entire group. |
| `style` | `AuraRadioStyle` | `.standard` | No | Visual style variant |
| `indicatorPosition` | `AuraRadioIndicatorPosition` | `.leading` | No | Position of the radio indicator |
| `direction` | `Axis` | `.vertical` | No | Layout axis for the option list |
| `spacing` | `double` | `AuraSpacing.space12` | No | Spacing between options |
| `onDark` | `bool` | `false` | No | Set `true` on dark surfaces for correct color resolution |
| `semanticLabel` | `String?` | `null` | No | Screen reader label describing the group's purpose |
| `helperText` | `String?` | `null` | No | Helper text below the group. Hidden when validation is active. |
| `errorText` | `String?` | `null` | No | Error message. Takes precedence over all other helper text. |
| `warningText` | `String?` | `null` | No | Warning message. Overridden by `errorText`. |
| `successText` | `String?` | `null` | No | Success message. Overridden by `errorText` and `warningText`. |

## Design Tokens (Internals)

### Radio Indicator

The circular indicator is 24 px (`AuraSpacing.space24`) with an 8 px (`AuraSpacing.space8`) inner dot. Both animate via `AuraMotion.durationFast` with `AuraMotion.easeInOut`. The border uses `AuraSpacing.borderWidthDefault`.

| Condition | Ring Color | Inner Fill |
|-----------|-----------|------------|
| Unselected, light | `AuraColors.borderDefault` | transparent |
| Unselected, dark | `AuraColors.alphaWhite20` | transparent |
| Selected, light | `AuraColors.interactivePrimaryDefault` | `AuraColors.interactivePrimaryDefault` |
| Selected, dark | `AuraColors.alphaWhite60` | `AuraColors.alphaWhite60` |
| Selected, glass dark | `AuraColors.interactivePrimaryDefault` | `AuraColors.interactivePrimaryDefault` |
| Focused, light | `AuraColors.interactivePrimaryDefault` | (unchanged) |
| Focused, dark | `AuraColors.alphaWhite60` | (unchanged) |
| Disabled, light | `AuraColors.borderDisabled` | `AuraColors.textOnDisabled` (if selected) |
| Disabled, dark | `AuraColors.stateDisabledDarkBorder` | `AuraColors.textOnDisabled` (if selected) |

### Label and Subtitle Typography

| Element | Token | Font | Weight | Size |
|---------|-------|------|--------|------|
| Label | `AuraTextStyles.paragraphRegular` | Inter | 400 | 16 px |
| Subtitle (tile only) | `AuraTextStyles.paragraphSmall` | Inter | 400 | 14 px |
| Helper/validation text | `AuraTextStyles.paragraphSmall` | Inter | 400 | 14 px |

### Label Color Resolution

| Condition | Token |
|-----------|-------|
| Enabled, light | `AuraColors.textPrimary` |
| Enabled, dark | `AuraColors.textInverse` |
| Glass selected, dark | `AuraColors.textPrimary` |
| Disabled, light | `AuraColors.textDisabled` |
| Disabled, dark | `AuraColors.stateDisabledDarkFg` |

### Tile Backgrounds

| Condition | Fill |
|-----------|------|
| Unselected, light | `AuraColors.surfaceRaised` |
| Unselected, dark | `AuraColors.alphaWhite10` |
| Selected, light | `AuraColors.surfaceSecondary` |
| Selected, dark | `AuraColors.alphaWhite20` |
| Glass unselected, light | `AuraColors.sand950Alpha10` |
| Glass unselected, dark | `AuraColors.alphaWhite10` |
| Glass selected, light | `AuraGradients.tileGlassLight` |
| Glass selected, dark | `AuraGradients.tileGlassDark` |
| Disabled, light | `AuraColors.surfaceDisabled` |
| Disabled, dark | `AuraColors.stateDisabledDarkBg` |

Tile border radius is `AuraSpacing.radiusXxl` via `ContinuousRectangleBorder`. Tile border color is `AuraColors.borderSubtle` (light) or `AuraColors.alphaWhite10` (dark).

### Validation Color Resolution

| State | Light Token | Dark Token |
|-------|------------|------------|
| Error | `AuraColors.statusErrorStrong` | `AuraColors.statusErrorDefault` |
| Warning | `AuraColors.statusWarningStrong` | `AuraColors.statusWarningDefault` |
| Success | `AuraColors.statusSuccessStrong` | `AuraColors.statusSuccessDefault` |
| Helper (no validation) | `AuraColors.textSecondary` | `AuraColors.textInverseSubtle` |

### Spacing Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `AuraSpacing.space4` | 4 px | Gap between label and subtitle in tiles |
| `AuraSpacing.space6` | 6 px | Gap between group and helper text row |
| `AuraSpacing.space12` | 12 px | Default option spacing, tile internal gaps, tile vertical padding, helper text left indent |
| `AuraSpacing.space16` | 16 px | Tile horizontal padding, tile vertical padding (when leading widget present) |
| `AuraSpacing.space48` | 48 px | Standard-mode hit target (wrapping the 24 px indicator) |

### Motion Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `AuraMotion.durationFast` | 100 ms | Indicator animation, pressed opacity |
| `AuraMotion.easeInOut` | `Curves.easeInOut` | Indicator grow/shrink curve |
| `AuraOpacity.pressedFeedback` | | Tap-down opacity for press feedback |

## Widget Tree

### Standard mode

```
Semantics (container: true, label: semanticLabel)
 └─ Column/Row (mainAxisSize: min)
     ├─ GestureDetector
     │   └─ AnimatedOpacity (pressedFeedback)
     │       └─ Row (mainAxisSize: min)
     │           ├─ Semantics (label, selected, enabled)
     │           │   └─ Focus
     │           │       └─ SizedBox (48x48 hit target)
     │           │           └─ AnimatedContainer (radio indicator)
     │           │               └─ AnimatedContainer (inner dot)
     │           └─ Flexible → Text (label)
     ├─ SizedBox (spacing)
     └─ ... (more options)
```

### Tile mode

```
Semantics (container: true, label: semanticLabel)
 └─ Column/Row (mainAxisSize: min)
     ├─ Semantics (label, selected, enabled)
     │   └─ Focus
     │       └─ GestureDetector
     │           └─ AnimatedOpacity (pressedFeedback)
     │               └─ Container (ShapeDecoration, ContinuousRectangleBorder)
     │                   └─ Padding (space16 h, space12/16 v)
     │                       └─ Row
     │                           ├─ [radio indicator]
     │                           ├─ SizedBox (space12)
     │                           ├─ [if leading] Widget + SizedBox (space12)
     │                           └─ Expanded → Column
     │                               ├─ Text (label)
     │                               └─ [if subtitle] Text (subtitle)
     ├─ SizedBox (spacing)
     └─ ... (more options)
```

When helper/validation text is present, the entire group is wrapped in a `Column` with a `Text` widget below.

## Usage Examples

### Basic vertical group

```dart
AuraRadioGroup<String>(
  options: [
    AuraRadioOption(value: 'a', label: 'Option A'),
    AuraRadioOption(value: 'b', label: 'Option B'),
    AuraRadioOption(value: 'c', label: 'Option C'),
  ],
  value: selectedValue,
  onChanged: (value) => setState(() => selectedValue = value),
)
```

### Horizontal layout

```dart
AuraRadioGroup<String>(
  options: [
    AuraRadioOption(value: 'daily', label: 'Daily'),
    AuraRadioOption(value: 'weekly', label: 'Weekly'),
  ],
  direction: Axis.horizontal,
  value: frequency,
  onChanged: (v) => setState(() => frequency = v),
)
```

### Tile style with subtitles

```dart
AuraRadioGroup<String>(
  style: AuraRadioStyle.tile,
  options: [
    AuraRadioOption(
      value: 'free',
      label: 'Free Plan',
      subtitle: 'Basic features for individuals',
    ),
    AuraRadioOption(
      value: 'pro',
      label: 'Pro Plan',
      subtitle: 'Advanced features for teams',
    ),
  ],
  value: plan,
  onChanged: (v) => setState(() => plan = v),
)
```

### Glass tiles on a dark surface

```dart
AuraRadioGroup<String>(
  style: AuraRadioStyle.tileGlass,
  onDark: true,
  options: [
    AuraRadioOption(value: 'walk', label: 'Walking'),
    AuraRadioOption(value: 'run', label: 'Running'),
  ],
  value: activity,
  onChanged: (v) => setState(() => activity = v),
)
```

### With validation

```dart
AuraRadioGroup<String>(
  options: options,
  value: selectedValue,
  onChanged: (v) => setState(() => selectedValue = v),
  errorText: selectedValue == null ? 'Please select an option' : null,
)
```

### Disabled group

```dart
AuraRadioGroup<String>(
  options: options,
  value: 'a',
  onChanged: null, // disables the entire group
)
```

### Trailing indicator with individual disabled option

```dart
AuraRadioGroup<String>(
  indicatorPosition: AuraRadioIndicatorPosition.trailing,
  options: [
    AuraRadioOption(value: 'a', label: 'Available'),
    AuraRadioOption(value: 'b', label: 'Unavailable', enabled: false),
  ],
  value: selected,
  onChanged: (v) => setState(() => selected = v),
)
```

## Accessibility

- Group level: `Semantics(container: true, label: semanticLabel)`.
- Option level: each option wrapped in `Semantics(label:, selected:, enabled:, excludeSemantics: true)`.
- Provide `semanticLabel` to describe the group purpose (e.g., "Select your plan").
- Standard mode uses a 48x48 hit target around the 24 px indicator, meeting the minimum touch target requirement.
- Tile mode uses the full tile area as the tap target.
- Selected state is communicated through both a filled indicator dot and a background color change, so color is never the sole signal.
- Validation messages are rendered as visible text below the group.

## Do / Don't

| Do | Don't |
|----|-------|
| Use `standard` for compact form fields with few options | Use for long lists with 7+ options (use a dropdown or bottom sheet) |
| Use `tile` or `tileGlass` when options need visual prominence | Mix tile and standard styles in the same form section |
| Provide `semanticLabel` describing the group's purpose | Rely solely on surrounding text for accessibility context |
| Set `onDark: true` when placing on dark backgrounds | Omit `onDark` on dark surfaces (colors will be unreadable) |
| Use `subtitle` in tile mode for additional context | Put long descriptions in `subtitle` (keep to one line) |
| Pass `onChanged: null` to disable the group | Wrap in `IgnorePointer` or `AbsorbPointer` to disable |
| Use `errorText` for form validation feedback | Show validation state through color alone |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraCheckbox` | Multi-select from a list of options |
| `AuraSwitch` | Binary on/off toggle |
| `AuraSegmentedControl` | Compact single-select where all options are always visible |
| `AuraButton` | Standalone actions, not selection from a set |
| `AuraListItem` | Tappable rows that navigate rather than select |

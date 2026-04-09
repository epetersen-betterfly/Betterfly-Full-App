# AuraTextField

Styled text input with label, helper text, validation states, and optional prefix/suffix icons. Uses Aura foundation tokens for consistent styling across all input surfaces.

**Do not use for:** rich text editing, search bars with autocomplete (use `AuraSearchField`), or inline editable labels.

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `label` | `String?` | `null` | No | Label text displayed above the input |
| `hint` | `String?` | `null` | No | Placeholder text shown when empty |
| `helperText` | `String?` | `null` | No | Helper text below the input. Hidden when validation is active. |
| `errorText` | `String?` | `null` | No | Error message. Red border + icon. Highest priority. |
| `warningText` | `String?` | `null` | No | Warning message. Amber border + icon. |
| `successText` | `String?` | `null` | No | Success message. Green border + icon. |
| `onChanged` | `ValueChanged<String>?` | `null` | No | Called when text value changes |
| `onSubmitted` | `ValueChanged<String>?` | `null` | No | Called on keyboard submit |
| `prefixIcon` | `IconData?` | `null` | No | Leading icon inside the input |
| `suffixIcon` | `IconData?` | `null` | No | Trailing icon. Ignored when `suffixWidget` is set. |
| `suffixWidget` | `Widget?` | `null` | No | Custom trailing widget (takes precedence over `suffixIcon`) |
| `onSuffixTap` | `VoidCallback?` | `null` | No | Called when suffix icon is tapped |
| `enabled` | `bool` | `true` | No | Whether the field accepts input |
| `obscureText` | `bool` | `false` | No | Whether text is obscured (passwords) |
| `maxLines` | `int` | `1` | No | Maximum lines. Values >= 3 use larger border radius. |
| `maxLength` | `int?` | `null` | No | Maximum characters. Shows counter when set. |
| `keyboardType` | `TextInputType?` | `null` | No | Keyboard type |
| `textInputAction` | `TextInputAction?` | `null` | No | Text input action (done, next, search) |
| `inputFormatters` | `List<TextInputFormatter>?` | `null` | No | Input formatters for validation/masking |
| `controller` | `TextEditingController?` | `null` | No | External text editing controller |
| `focusNode` | `FocusNode?` | `null` | No | External focus node |
| `onDark` | `bool` | `false` | No | Set `true` on dark surfaces for correct color resolution |
| `semanticLabel` | `String?` | `null` | No | Accessibility label. Falls back to `label`. |
| `autofocus` | `bool` | `false` | No | Whether to autofocus on build |

## Design Tokens (Internals)

### Fill Color

| Condition | Token | Hex / Value |
|-----------|-------|-------------|
| Enabled, light surface | `AuraColors.surfaceSunken` | neutral300 |
| Enabled, dark surface | `AuraColors.alphaWhite10` | 10% white |
| Disabled, light surface | `AuraColors.surfaceDisabled` | neutral200 |
| Disabled, dark surface | `AuraColors.stateDisabledDarkBg` | alphaWhite10 |

### Border Color

| Condition | Token |
|-----------|-------|
| Rest (no focus, no validation) | `Colors.transparent` |
| Focused, light surface | `AuraColors.interactivePrimaryDefault` |
| Focused, dark surface | `AuraColors.alphaWhite60` |
| Error validation | `AuraColors.statusErrorStrong` (light) / `AuraColors.statusErrorDefault` (dark) |
| Warning validation | `AuraColors.statusWarningStrong` (light) / `AuraColors.statusWarningDefault` (dark) |
| Success validation | `AuraColors.statusSuccessStrong` (light) / `AuraColors.statusSuccessDefault` (dark) |
| Disabled | `Colors.transparent` |

### Text Color Resolution

| Element | Light Enabled | Dark Enabled | Light Disabled | Dark Disabled |
|---------|--------------|--------------|----------------|---------------|
| Input text | `AuraColors.textPrimary` | `AuraColors.textInverse` | `AuraColors.textDisabled` | `AuraColors.stateDisabledDarkFg` |
| Label | `AuraColors.textSecondary` | `AuraColors.textInverseSubtle` | `AuraColors.textDisabled` | `AuraColors.stateDisabledDarkFg` |
| Hint | `AuraColors.textDisabled` | `AuraColors.stateDisabledDarkFg` | (same) | (same) |
| Helper / counter | `AuraColors.textSecondary` | `AuraColors.textInverseSubtle` | n/a | n/a |
| Helper (validation) | Matches validation color | Matches validation color | n/a | n/a |

### Icon Color Resolution

| Condition | Token |
|-----------|-------|
| Enabled, light | `AuraColors.iconSecondary` |
| Enabled, dark | `AuraColors.iconInverse` |
| Disabled, light | `AuraColors.iconDisabled` |
| Disabled, dark | `AuraColors.stateDisabledDarkFg` |
| Validation icon | Matches validation color (`statusError*`, `statusWarning*`, `statusSuccess*`) |

### Typography

| Element | Token | Font | Weight | Size | Line Height |
|---------|-------|------|--------|------|-------------|
| Input text | `AuraTextStyles.paragraphRegular` | Inter | 400 | 16 px | 140% |
| Hint text | `AuraTextStyles.paragraphRegular` | Inter | 400 | 16 px | 140% |
| Label | `AuraTextStyles.labelMd` | Inter | 500 | 14 px | 100% |
| Helper / counter | `AuraTextStyles.paragraphSmall` | Inter | 400 | 14 px | 140% |

### Spacing, Radius, Shadows, and Icons

| Token | Value | Usage |
|-------|-------|-------|
| `AuraSpacing.space6` | 6 px | Label-to-field gap, field-to-helper gap |
| `AuraSpacing.space8` | 8 px | Prefix icon right padding, suffix internal gaps |
| `AuraSpacing.space14` | 14 px | Vertical content padding |
| `AuraSpacing.space16` | 16 px | Horizontal content padding, label offset, icon padding, counter padding |
| `AuraSpacing.space24` | 24 px | Min icon constraint width calculation |
| `AuraSpacing.iconXs` | 12 px | Prefix, suffix, and validation icon size |
| `AuraSpacing.radiusFull` | 100 px | Pill border radius for single-line (`maxLines < 3`) |
| `AuraSpacing.radiusXl` | 24 px | Border radius for multi-line (`maxLines >= 3`) |
| `AuraSpacing.borderWidthDefault` | 1 px | All border strokes |
| `AuraShadows.subtle` | (list) | Field shadow when enabled |
| `AuraShadows.xs` | (list) | Field shadow when disabled |
| `AuraIcons.errorFilled` | (list) | Validation icon for error state |
| `AuraIcons.warningFilled` | (list) | Validation icon for warning state |
| `AuraIcons.successFilled` | (list) | Validation icon for success state |

## Widget Tree

```
Semantics (textField: true, enabled: widget.enabled, label: semanticLabel ?? label)
 └─ Column (crossAxis: start, mainAxisSize: min)
     ├─ [if label] Padding (left: space16 + borderWidthDefault)
     │   └─ Text (label, labelMd + _labelColor)
     ├─ [if label] SizedBox (height: space6)
     ├─ Container (boxShadow: subtle or xs)
     │   └─ TextField
     │       ├─ [if prefixIcon] Padding (left: space16, right: space8)
     │       │   └─ Icon (iconXs, _iconColor)
     │       └─ [if suffix] Padding (left: space8, right: space16)
     │           └─ Row (mainAxisSize: min)
     │               ├─ [if validation] Icon (iconXs, _validationColor)
     │               ├─ [if validation + suffix] SizedBox (space8)
     │               └─ [suffixWidget or InkWell → Icon]
     ├─ [if helperRow] SizedBox (height: space6)
     └─ [if helperRow] Padding (left: space16 + borderWidthDefault)
         └─ Row
             ├─ Expanded → Text (helper/validation text, paragraphSmall)
             └─ [if maxLength] Padding (right: space16)
                 └─ Text (counter, paragraphSmall)
```

Key details: label and helper text are offset by `space16 + borderWidthDefault` to align with input text inside the pill border. The helper row appears when any of `errorText`, `warningText`, `successText`, `helperText`, or `maxLength` is set. Validation priority: error > warning > success > helperText. The suffix area stacks the validation icon to the left of the user-provided suffix icon/widget.

## Usage Examples

### Basic text field with label

```dart
AuraTextField(
  label: 'Email',
  hint: 'Enter your email address',
  onChanged: (value) => handleEmail(value),
)
```

### With error validation

```dart
AuraTextField(
  label: 'Email',
  hint: 'Enter your email address',
  errorText: 'Please enter a valid email',
  onChanged: (value) => validate(value),
)
```

### With prefix and suffix icons

```dart
AuraTextField(
  label: 'Search',
  hint: 'Search items...',
  prefixIcon: AuraIcons.search,
  suffixIcon: AuraIcons.close,
  onSuffixTap: () => clearSearch(),
)
```

### Password field

```dart
AuraTextField(
  label: 'Password',
  obscureText: true,
  suffixIcon: AuraIcons.eye,
  onSuffixTap: () => toggleVisibility(),
)
```

### Multi-line with character counter

```dart
AuraTextField(
  label: 'Bio',
  hint: 'Tell us about yourself',
  maxLines: 5,
  maxLength: 200,
  helperText: 'Keep it brief',
)
```

### On a dark surface

```dart
AuraTextField(
  label: 'Name',
  hint: 'Enter your name',
  onDark: true,
)
```

### Disabled field

```dart
AuraTextField(
  label: 'Account ID',
  hint: 'Auto-generated',
  enabled: false,
)
```

## Accessibility

- Wraps the entire component in `Semantics(textField: true, enabled: ..., excludeSemantics: true)`.
- `semanticLabel` falls back to `label`. Provide a custom label when `label` is null or ambiguous.
- Disabled state is communicated via `enabled: false` on both the `Semantics` node and the underlying `TextField`.
- Validation states pair colored borders with filled status icons and descriptive helper text, so meaning is never conveyed by color alone.
- Single-line field height is approximately 48 px, meeting the minimum touch target requirement.
- Suffix icon uses `InkWell` with `CircleBorder` for a clear tap target.

## Do / Don't

| Do | Don't |
|----|-------|
| Use `errorText` / `warningText` / `successText` for validation feedback | Manually color the border or add validation icons outside the component |
| Set `onDark: true` on dark surfaces | Rely on `onDark` for app-wide theme switching (use `AuraColorScheme`) |
| Provide `semanticLabel` when `label` is null | Leave both `label` and `semanticLabel` null (screen readers need context) |
| Use `maxLength` to show a character counter | Build a custom counter widget outside the field |
| Use `suffixWidget` for spinners or custom controls | Nest complex widget trees inside the suffix area |
| Pass `onTap: null` via `enabled: false` to disable | Wrap in `IgnorePointer` or `AbsorbPointer` to disable |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraSearchField` | Search inputs with autocomplete or filter behavior |
| `AuraDropdownField` | Selection from a predefined list of options |
| `AuraButton` | Standalone actions, not text input |
| `AuraTag` | Non-interactive labels or status badges |

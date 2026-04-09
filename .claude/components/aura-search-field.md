# AuraSearchField

Pill-shaped search input with a filled background, leading search icon, and an optional clear button that appears when the field contains text. Supports an optional type-ahead mode with debounced async suggestions displayed in a dropdown overlay.

**Do not use for:** general text input (use `AuraTextField`), dropdown selection without search (use `AuraSelect`), or filtering a visible list inline (handle filtering in your own widget).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `label` | `String?` | `null` | No | Label text displayed above the field using `AuraTextStyles.labelMd`. |
| `hint` | `String?` | `null` | No | Placeholder text. Defaults to `'Search...'`. |
| `helperText` | `String?` | `null` | No | Helper text below the field. Hidden when a validation state is active. |
| `errorText` | `String?` | `null` | No | Error message. Renders red border, filled error icon, red helper text. Highest precedence. |
| `warningText` | `String?` | `null` | No | Warning message. Renders amber border, filled warning icon, amber helper text. |
| `successText` | `String?` | `null` | No | Success message. Renders green border, filled success icon, green helper text. |
| `onChanged` | `ValueChanged<String>?` | `null` | No | Called when the text value changes. |
| `onSubmitted` | `ValueChanged<String>?` | `null` | No | Called when the user submits (presses enter / done). |
| `enabled` | `bool` | `true` | No | Whether the field is enabled. |
| `onDark` | `bool` | `false` | No | Set `true` on dark surfaces for correct color mapping. |
| `controller` | `TextEditingController?` | `null` | No | External controller. An internal one is created when `null`. |
| `semanticLabel` | `String?` | `null` | No | Screen reader label. Falls back to `label`, then `'Search'`. |
| `suggestionsBuilder` | `Future<List<T>> Function(String)?` | `null` | No | Async builder returning suggestion items. When `null`, no dropdown is shown. |
| `suggestionItemBuilder` | `Widget Function(BuildContext, T)?` | `null` | No | Builds a single suggestion row. Required when `suggestionsBuilder` is provided. |
| `onSuggestionSelected` | `ValueChanged<T>?` | `null` | No | Called when a suggestion is tapped. |
| `emptyBuilder` | `WidgetBuilder?` | `null` | No | Builder for the "no results" state. Defaults to centered "No results found" text. |
| `loadingBuilder` | `WidgetBuilder?` | `null` | No | Builder for the loading state. Defaults to a circular progress indicator. |
| `maxVisibleSuggestions` | `int` | `5` | No | Maximum visible suggestion rows before scrolling. |
| `minQueryLength` | `int` | `1` | No | Minimum characters before suggestions are requested. |
| `debounceDuration` | `Duration` | `300 ms` | No | Debounce duration for suggestion requests. |

## Design Tokens (Internals)

### Color Resolution

All colors branch on `onDark` and `enabled` state:

| Context | Condition | Token | Hex / Note |
|---------|-----------|-------|------------|
| Fill | Enabled, light | `AuraColors.surfaceSunken` | neutral300 |
| Fill | Enabled, dark | `AuraColors.alphaWhite10` | 10% white |
| Fill | Disabled, light | `AuraColors.surfaceDisabled` | neutral200 |
| Fill | Disabled, dark | `AuraColors.stateDisabledDarkBg` | 10% white |
| Border | Focused, light | `AuraColors.interactivePrimaryDefault` | Primary green |
| Border | Focused, dark | `AuraColors.alphaWhite60` | 60% white |
| Border | Validation | `_validationColor` | Error/warning/success token per state |
| Border | Default | `Colors.transparent` | No visible stroke |
| Search icon | Enabled, light | `AuraColors.iconSecondary` | Neutral icon |
| Search icon | Enabled, dark | `AuraColors.iconInverse` | White icon |
| Search icon | Disabled, light | `AuraColors.iconDisabled` | Dimmed icon |
| Search icon | Disabled, dark | `AuraColors.stateDisabledDarkFg` | 40% white |
| Input text | Enabled, light | `AuraColors.textPrimary` | #042914 |
| Input text | Enabled, dark | `AuraColors.textInverse` | White text |
| Hint text | Light | `AuraColors.textDisabled` | neutral500 |
| Hint text | Dark | `AuraColors.stateDisabledDarkFg` | 40% white |
| Label | Enabled, light | `AuraColors.textSecondary` | #737168 |
| Label | Enabled, dark | `AuraColors.textInverseSubtle` | Subtle white |
| Cursor | Light | `AuraColors.interactivePrimaryDefault` | Primary green |
| Cursor | Dark | `AuraColors.alphaWhite60` | 60% white |

Validation color tokens (applied to border, icon, and helper text):

| State | Light Token | Dark Token |
|-------|-------------|------------|
| Error | `AuraColors.statusErrorStrong` | `AuraColors.statusErrorDefault` |
| Warning | `AuraColors.statusWarningStrong` | `AuraColors.statusWarningDefault` |
| Success | `AuraColors.statusSuccessStrong` | `AuraColors.statusSuccessDefault` |

### Typography Resolution

| Context | Token | Font | Weight | Size | Line Height | Letter Spacing |
|---------|-------|------|--------|------|-------------|----------------|
| Label / Input / Hint | `AuraTextStyles.labelMd` | Inter | 500 (Medium) | 14 px | 100% | -0.14 px |
| Helper / Empty state | `AuraTextStyles.paragraphSmall` | Inter | 400 (Regular) | 14 px | 140% | -0.14 px |

### Spacing Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `AuraSpacing.heightMd` | 48 px | Field height and suggestion row height |
| `AuraSpacing.radiusFull` | 100 px | Pill border radius on the input container |
| `AuraSpacing.radiusLg` | 20 px | Dropdown overlay border radius |
| `AuraSpacing.radiusMd` | 12 px | Individual suggestion tile border radius |
| `AuraSpacing.borderWidthDefault` | 1 px | Border stroke width |
| `AuraSpacing.space16` | 16 px | Horizontal padding inside field, label left indent |
| `AuraSpacing.space12` | 12 px | Suggestion tile horizontal padding |
| `AuraSpacing.space8` | 8 px | Gap between search icon and input, inter-icon gap |
| `AuraSpacing.space6` | 6 px | Label-to-field and field-to-helper vertical gap |
| `AuraSpacing.space4` | 4 px | Dropdown offset below field, suggestion tile padding |
| `AuraSpacing.iconSmMd` | 20 px | Leading search icon size |
| `AuraSpacing.iconXs` | 12 px | Clear button icon, validation icon, spinner size |
| `AuraSpacing.iconSm` | 16 px | Default loading spinner size (overlay) |
| `AuraSpacing.strokeSpinner` | 2 px | Spinner stroke width |

### Other Tokens

| Token | Usage |
|-------|-------|
| `AuraShadows.subtle` | Field shadow (enabled) |
| `AuraShadows.xs` | Field shadow (disabled) |
| `AuraShadows.medium` | Suggestions dropdown shadow |
| `AuraIcons.search` | Leading search icon (always visible) |
| `AuraIcons.close` | Clear button (visible when text is present) |
| `AuraIcons.errorFilled` / `warningFilled` / `successFilled` | Validation state icons |

## Widget Tree

```
Semantics (textField: true, enabled: ..., label: semanticLabel ?? label ?? 'Search')
 └─ Column (crossAxisAlignment: start, mainAxisSize: min)
     ├─ [if label] Padding(left: space16) → Text (label, labelMd)
     ├─ [if label] SizedBox(space6)
     ├─ CompositedTransformTarget
     │   └─ Container (heightMd, pill radius, fill + border + shadow)
     │       └─ Row
     │           ├─ SizedBox(space16)
     │           ├─ Icon (search, iconSmMd, _iconColor)
     │           ├─ SizedBox(space8)
     │           ├─ Expanded → TextField (labelMd, no decoration borders)
     │           ├─ [if validation] SizedBox(space8) → Icon (validation, iconXs)
     │           ├─ [if suffix] SizedBox(space8) → clear icon or spinner
     │           └─ SizedBox(space16)
     ├─ [if helperRow] SizedBox(space6)
     └─ [if helperRow] Padding(left: space16) → Text (helperText, paragraphSmall)
```

Suggestions overlay (when type-ahead is active):

```
CompositedTransformFollower (offset: space4 below field)
 └─ Container (width: field width, maxHeight: maxVisibleSuggestions * heightMd)
     └─ ClipRRect (radiusLg)
         └─ Loading state | Empty state | SingleChildScrollView → Column of suggestion tiles
```

Key details:
- The input container uses `radiusFull` for the pill shape. All internal borders are removed from the `TextField` decoration.
- `CompositedTransformTarget` / `CompositedTransformFollower` keeps the dropdown anchored to the field across scrolling and layout changes.
- The clear button replaces itself with a small spinner while suggestions are loading.
- Dropdown uses `AuraShadows.medium` and `radiusLg` to visually separate from the field.

## Usage Examples

### Basic search input

```dart
AuraSearchField(
  hint: 'Try looking for a term, date or name',
  onChanged: (query) => filterResults(query),
  onSubmitted: (query) => performSearch(query),
)
```

### With label and helper text

```dart
AuraSearchField(
  label: 'Search benefits',
  hint: 'Type a keyword...',
  helperText: 'Search by name, category, or date',
  onChanged: (query) => filterBenefits(query),
)
```

### Type-ahead with suggestions

```dart
AuraSearchField<Benefit>(
  hint: 'Search benefits...',
  suggestionsBuilder: (query) => api.searchBenefits(query),
  suggestionItemBuilder: (context, benefit) => Text(benefit.name),
  onSuggestionSelected: (benefit) => navigateTo(benefit),
)
```

### With error state

```dart
AuraSearchField(
  hint: 'Search...',
  errorText: 'No matching results. Try a different term.',
  onChanged: (q) => search(q),
)
```

### On a dark surface

```dart
Container(
  color: AuraColors.surfaceInverse,
  padding: EdgeInsets.all(AuraSpacing.space16),
  child: AuraSearchField(
    hint: 'Search...',
    onDark: true,
    onChanged: (q) => search(q),
  ),
)
```

### Disabled

```dart
const AuraSearchField(
  hint: 'Search unavailable',
  enabled: false,
)
```

## Accessibility

- Wraps the entire component in `Semantics(textField: true, enabled: ..., excludeSemantics: true)`.
- `semanticLabel` falls back to `label`, then to `'Search'`. Provide a custom label when multiple search fields appear on the same screen.
- Clear button has `Semantics(button: true, label: 'Clear search')`.
- Suggestions list is wrapped in `Semantics(label: 'Search suggestions, N results')`.
- Loading and empty states each carry their own semantic labels.
- Field height is 48 px, meeting the 48x48 minimum touch target.
- Validation states pair colored borders with filled icons and descriptive text, never relying on color alone.

## Do / Don't

| Do | Don't |
|----|-------|
| Use for search or filter inputs with a magnifying glass affordance | Use for general text entry (use `AuraTextField`) |
| Set `onDark: true` when placed on dark backgrounds | Rely on `onDark` for app-wide theme switching |
| Provide `semanticLabel` when multiple search fields exist on one screen | Leave the default `'Search'` label when context is ambiguous |
| Use `suggestionsBuilder` for server-backed autocomplete | Build your own overlay for suggestions outside the component |
| Pass `enabled: false` to disable | Wrap in `IgnorePointer` or `AbsorbPointer` to disable |
| Use validation props (`errorText`, `warningText`) for search feedback | Display validation feedback in a separate widget |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraTextField` | General text input without the search icon or pill shape |
| `AuraSelect` | Dropdown selection without free-text search |
| `AuraIconButton` | Standalone search icon tap (e.g., toggling a search bar) |
| `AuraListItem` | Displaying search result rows in a list |

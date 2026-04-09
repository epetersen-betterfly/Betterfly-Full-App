# AuraDivider

A token-driven horizontal line used to separate content sections. Unlike Flutter's built-in `Divider`, this primitive defaults to Aura spacing and color tokens so every divider in the application is visually consistent without manual configuration.

**Layer:** Primitive

**Do not use for:** vertical separators, interactive boundaries, or decorative accent lines (use a styled `Container` instead).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `color` | `Color` | `AuraColors.borderSubtle` | No | The color of the divider line |
| `thickness` | `double` | `AuraSpacing.borderWidthThin` | No | The visible height of the divider line (0.5 px default) |
| `indent` | `double` | `0` | No | Empty space before the start of the divider line |
| `endIndent` | `double` | `0` | No | Empty space after the end of the divider line |
| `height` | `double` | `AuraSpacing.space16` | No | Total vertical space the divider occupies, including the line and whitespace above and below |

All parameters are optional. The widget renders a sensible default divider with no configuration required.

## Design Tokens (Internals)

### Color

| Token | Base Scale | Hex | Usage |
|-------|------------|-----|-------|
| `AuraColors.borderSubtle` | neutral200 | #EBE9E1 | Default divider line color |

The `color` property accepts any `Color`, so consumers can pass other border tokens such as `AuraColors.borderDefault` or `AuraColors.borderStrong` when stronger visual separation is needed.

### Spacing

| Token | Value | Usage in Component |
|-------|-------|--------------------|
| `AuraSpacing.borderWidthThin` | 0.5 px | Default line thickness |
| `AuraSpacing.space16` | 16 px | Default total vertical height (line + whitespace) |

The `indent` and `endIndent` properties default to `0` (raw value, not a token). This is intentional because zero indent is a neutral default that requires no semantic meaning.

## Widget Tree

```
Semantics (container: true)
 └─ SizedBox (height)
     └─ Center
         └─ Container (height: thickness, margin: indent/endIndent, color)
```

Key details:
- `SizedBox` enforces the total vertical space the divider occupies.
- `Center` vertically centers the visible line within that space, distributing equal whitespace above and below.
- `Container` draws the actual colored line. Horizontal insets use `EdgeInsetsDirectional` so `indent` maps to the start edge and `endIndent` to the end edge, respecting RTL layouts.
- No `Material` or `InkWell` is used because the divider is not interactive.

## States and Variants

`AuraDivider` has no enum-based variants or interactive states. All visual configuration is controlled through constructor properties.

| Configuration | Controlled By | Effect |
|---------------|---------------|--------|
| Default | All defaults applied | Subtle 0.5 px line in `borderSubtle` color with 16 px total height |
| Custom color | `color` property | Overrides the line color (e.g. `borderDefault`, `borderStrong`) |
| Custom thickness | `thickness` property | Overrides the visible line height |
| Indented | `indent` / `endIndent` | Adds horizontal inset from start and/or end edges |
| Custom height | `height` property | Changes total vertical space the divider occupies |

## Usage Examples

### Default divider

```dart
const AuraDivider()
```

### Indented divider (e.g. inside a list)

```dart
AuraDivider(
  indent: AuraSpacing.space16,
  endIndent: AuraSpacing.space16,
)
```

### Strong divider for prominent separation

```dart
AuraDivider(
  color: AuraColors.borderStrong,
  thickness: AuraSpacing.borderWidthDefault,
)
```

### Compact divider with less vertical space

```dart
AuraDivider(
  height: AuraSpacing.space8,
)
```

### Full-width divider between cards

```dart
Column(
  children: [
    AuraCard(...),
    const AuraDivider(),
    AuraCard(...),
  ],
)
```

### Asymmetric indent (e.g. aligned with list item content)

```dart
AuraDivider(
  indent: AuraSpacing.space48,
  endIndent: AuraSpacing.space16,
)
```

## Accessibility

- Wrapped in `Semantics(container: true)` so assistive technologies recognize it as a structural separator.
- No label is required because the divider is a decorative, non-interactive element.
- Not focusable and not part of the tab order.
- Touch target minimum does not apply (the divider is not interactive).
- Color independence is not a concern because the divider conveys structure through position, not color alone.

## Do / Don't

| Do | Don't |
|----|-------|
| Use for horizontal separation between content sections | Use for vertical dividers (build a rotated or custom widget) |
| Pass Aura border color tokens (`borderSubtle`, `borderDefault`, `borderStrong`) | Hardcode raw `Color` values in consumer code |
| Use `indent`/`endIndent` with spacing tokens to align with adjacent content | Use `Padding` around the divider to achieve indentation |
| Keep the default `height` for standard section gaps | Set `height` to `0`, which collapses the divider to just the line |
| Use `const AuraDivider()` when all defaults are acceptable | Recreate a divider manually with `Container` when `AuraDivider` suffices |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraListItem` | Built-in dividers between list rows (handles its own separators) |
| `AuraSurface` | When separation is achieved through elevated or tinted background surfaces rather than lines |
| `AuraCard` | When content groups need bounded containers, not just a line between them |
| Flutter `VerticalDivider` | When a vertical separator is needed (no Aura primitive exists for this yet) |

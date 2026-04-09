# AuraBox

The foundational container primitive for all surface-based UI elements. Provides consistent styling with background color or gradient, optional border, border radius, padding, clip behavior, shadow, and fixed height.

**This is a primitive, not an end-user component.** AuraBox is the lowest-level building block in the Aura DS layering system. Higher-level components such as `AuraCard`, `AuraGlassMorphism`, and `AuraGradientBorder` compose AuraBox internally. Use it when you need a styled container that none of the existing components cover, or when building a new component.

**Do not use for:** interactive surfaces (use `AuraCard` with `onTap`), frosted-glass effects (use `AuraGlassMorphism`), or gradient stroke treatments (use `AuraGradientBorder`).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `child` | `Widget` | | Yes | The box's content |
| `color` | `Color?` | `null` | No | Solid background color. Mutually exclusive with `gradient`. When both are `null`, the box is transparent. |
| `gradient` | `Gradient?` | `null` | No | Gradient background fill. Mutually exclusive with `color`. When provided, `color` is ignored. |
| `border` | `BoxBorder?` | `null` | No | Optional border applied to the box |
| `borderRadius` | `BorderRadiusGeometry` | `BorderRadius.zero` | No | Corner rounding for the box |
| `padding` | `EdgeInsetsGeometry` | `EdgeInsets.zero` | No | Internal padding between box edge and `child` |
| `height` | `double?` | `null` | No | Optional fixed height. When `null`, the box sizes to its content. |
| `clipBehavior` | `Clip` | `Clip.antiAlias` | No | Clip behavior of the container |
| `boxShadow` | `List<BoxShadow>?` | `null` | No | Optional shadow list for elevation. Use `AuraShadows` tokens. |

## Design Tokens (Internals)

AuraBox itself contains **no hardcoded token values**. It is a passthrough container where all visual configuration is supplied by the consumer. The tables below list the tokens commonly paired with AuraBox and their resolved values.

### Background Colors

| Token | Base Scale | Hex | Usage |
|-------|------------|-----|-------|
| `AuraColors.surfaceRaised` | white | `#FFFFFF` | Default light card background |
| `AuraColors.surfaceInverse` | green950 | `#042914` | Dark surface background |
| `AuraColors.surfaceTertiary` | cream200 | `#EDE9DF` | Tertiary/muted background |
| `AuraColors.surfaceDarkMid` | forest900 | `#123726` | Dark gradient start |
| `AuraColors.surfaceDarkAlt` | forest950 | `#0F1C14` | Dark gradient end |

### Border Colors

| Token | Base Scale | Hex | Usage |
|-------|------------|-----|-------|
| `AuraColors.alphaBlack5` | 5% black | `#0D000000` | Subtle container border |
| `AuraColors.borderDefault` | neutral400 | `#D4D2CB` | Standard container border |

### Border Radii

| Token | Value | Usage |
|-------|-------|-------|
| `AuraSpacing.radiusSm` | 8 px | Subtle rounding (tooltips, small containers) |
| `AuraSpacing.radiusMd` | 12 px | Medium rounding (input fields, small cards) |
| `AuraSpacing.radiusBase` | 16 px | Base rounding (glass cards, image overlays) |
| `AuraSpacing.radiusLg` | 20 px | Large rounding (standard cards, modals) |
| `AuraSpacing.radiusXl` | 24 px | Extra large rounding (featured cards) |
| `AuraSpacing.radiusXxl` | 32 px | Hero rounding (large hero cards) |

### Padding

| Token | Value | Usage |
|-------|-------|-------|
| `AuraSpacing.space16` | 16 px | Compact content padding |
| `AuraSpacing.space20` | 20 px | Standard card padding |
| `AuraSpacing.space24` | 24 px | Spacious section padding |

### Shadows

| Token | Layers | Usage |
|-------|--------|-------|
| `AuraShadows.small` | 2-layer (blur 4 + blur 2) | Cards, list items |
| `AuraShadows.medium` | 2-layer (blur 16 + blur 6) | Dropdowns, popovers |
| `AuraShadows.large` | 2-layer (blur 32 + blur 12) | Modals, dialogs |

## Widget Tree

```
Container (height, clipBehavior, padding)
 └─ BoxDecoration (color, gradient, borderRadius, border, boxShadow)
     └─ child
```

Key details:
- AuraBox renders a single Flutter `Container` with a `BoxDecoration`.
- `clipBehavior` defaults to `Clip.antiAlias`, so children that overflow the rounded corners are clipped smoothly.
- When `gradient` is provided alongside `color`, Flutter's `BoxDecoration` uses the gradient and ignores the color.
- No `Semantics` wrapper is present because AuraBox is a decorative layout primitive, not an interactive element.

## Usage Examples

### Solid color surface

```dart
AuraBox(
  color: AuraColors.surfaceRaised,
  borderRadius: BorderRadius.circular(AuraSpacing.radiusXl),
  padding: EdgeInsets.all(AuraSpacing.space20),
  child: Text('Card content'),
)
```

### Gradient surface

```dart
AuraBox(
  gradient: LinearGradient(
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
    colors: [AuraColors.surfaceDarkMid, AuraColors.surfaceDarkAlt],
  ),
  borderRadius: BorderRadius.circular(AuraSpacing.radiusMd),
  padding: EdgeInsets.all(AuraSpacing.space20),
  child: Text('Gradient content'),
)
```

### With border

```dart
AuraBox(
  color: AuraColors.surfaceRaised,
  border: Border.all(color: AuraColors.alphaBlack5),
  borderRadius: BorderRadius.circular(AuraSpacing.radiusBase),
  padding: EdgeInsets.all(AuraSpacing.space16),
  child: Text('Bordered container'),
)
```

### With shadow (elevated)

```dart
AuraBox(
  color: AuraColors.surfaceRaised,
  borderRadius: BorderRadius.circular(AuraSpacing.radiusLg),
  padding: EdgeInsets.all(AuraSpacing.space24),
  boxShadow: AuraShadows.medium,
  child: Text('Elevated surface'),
)
```

### Fixed height container

```dart
AuraBox(
  color: AuraColors.surfaceTertiary,
  borderRadius: BorderRadius.circular(AuraSpacing.radiusSm),
  height: 120,
  padding: EdgeInsets.all(AuraSpacing.space16),
  child: Center(child: Text('Fixed height')),
)
```

### Transparent box (padding/clipping only)

```dart
AuraBox(
  borderRadius: BorderRadius.circular(AuraSpacing.radiusMd),
  padding: EdgeInsets.all(AuraSpacing.space20),
  child: Image.asset('assets/photo.png'),
)
```

## Accessibility

- AuraBox is a **decorative container** with no semantic role. It does not wrap content in a `Semantics` widget.
- Interactive content placed inside an AuraBox must supply its own `Semantics` or `semanticLabel`.
- Color alone should never convey meaning. Pair background color changes with text or icon indicators.
- If you use AuraBox to group related content visually, consider wrapping it in `Semantics(container: true)` so screen readers treat it as a logical group.

## Do / Don't

| Do | Don't |
|----|-------|
| Use for custom styled containers that no existing component covers | Use instead of `AuraCard` when you need tap handling or ink effects |
| Pass `AuraColors.*` tokens for `color` and `border` | Hardcode raw `Color(0xFF...)` values in consumer code |
| Pass `AuraSpacing.radius*` tokens for `borderRadius` | Use raw numeric radius values like `BorderRadius.circular(16)` |
| Use `AuraShadows.*` for elevation | Build custom `BoxShadow` lists with hardcoded offsets and colors |
| Compose AuraBox inside higher-level components | Expose AuraBox directly in end-user screens when a semantic component exists |
| Leave `color` and `gradient` both `null` for a transparent clipping container | Set both `color` and `gradient` expecting them to layer together |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraCard` | Interactive surfaces with tap handling, ink effects, and built-in token defaults |
| `AuraGlassMorphism` | Frosted-glass backdrop blur effect |
| `AuraGradientBorder` | Gradient stroke border technique around a surface |
| `AuraSurface` | Foundational surface primitive (if available in your layer) |
| `AuraDivider` | Visual separation between content sections |

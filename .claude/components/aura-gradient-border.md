# AuraGradientBorder

A primitive that renders a gradient border effect using the double-container technique: an outer container with a gradient fill and a padding gap that reveals the gradient as a visible stroke around the child widget. The child is responsible for its own background and inner border radius.

**Layer:** Primitive (compositional building block, not an end-user component).

**Do not use for:** solid single-color borders (use a standard `Border`), interactive button outlines (use `AuraButton` which handles its own borders), or full card surfaces (use `AuraSurface`).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `child` | `Widget` | | Yes | Content rendered inside the gradient border. Should provide its own background and inner radius. |
| `gradient` | `Gradient` | `AuraGradients.borderSubtle` | No | The gradient used to paint the border stroke. |
| `strokeWidth` | `double` | `AuraSpacing.borderWidthDefault` (1.0 px) | No | Thickness of the gradient border. |
| `borderRadius` | `BorderRadiusGeometry` | `BorderRadius.zero` | No | Outer border radius of the gradient container. |
| `height` | `double?` | `null` | No | Optional fixed height for the outer container. |
| `clipBehavior` | `Clip` | `Clip.antiAlias` | No | Clip behavior of the outer container. |
| `shape` | `ShapeBorder?` | `null` | No | When provided, the outer container uses `ShapeDecoration` instead of `BoxDecoration`. Use for squircle (`ContinuousRectangleBorder`) or other non-standard shapes. |

### Static Methods

| Method | Returns | Description |
|--------|---------|-------------|
| `computeInnerRadius(BorderRadius outerRadius, {double strokeWidth})` | `BorderRadius` | Subtracts `strokeWidth` from each corner of the outer radius. Clamps to zero so negative radii never occur. Use this to calculate the inner child's border radius for uniform border thickness. |

## Design Tokens (Internals)

### Gradient Resolution

| Condition | Token | Description |
|-----------|-------|-------------|
| Default (no `gradient` override) | `AuraGradients.borderSubtle` | Vertical fade from 4% to 8% green950 opacity, top to bottom |
| Custom gradient | Caller-provided `Gradient` | Any `LinearGradient`, `RadialGradient`, or `SweepGradient` |

### Spacing Tokens

| Token | Value | Usage in Primitive |
|-------|-------|--------------------|
| `AuraSpacing.borderWidthDefault` | 1.0 px | Default `strokeWidth`, applied as `Padding` around the child |
| `AuraSpacing.borderWidthThin` | 0.5 px | Common alternative for hairline gradient borders |

### Radius Tokens (commonly paired)

| Token | Value | Usage |
|-------|-------|-------|
| `AuraSpacing.radiusMd` | 12 px | Small cards, input fields |
| `AuraSpacing.radiusBase` | 16 px | Glass cards, metric tiles |
| `AuraSpacing.radiusLg` | 20 px | Standard cards, modals |
| `AuraSpacing.radiusXl` | 24 px | Featured cards, prominent containers |

## Widget Tree

```
Container (height, clipBehavior, decoration: BoxDecoration or ShapeDecoration)
 └─ Padding (EdgeInsets.all(strokeWidth))
     └─ child
```

Key details:
- The outer `Container` paints the gradient fill across its full area.
- `Padding` insets the child by `strokeWidth` on all sides, exposing a strip of gradient as the visible border.
- When `shape` is `null`, decoration is a `BoxDecoration` with `borderRadius`. When `shape` is provided, decoration is a `ShapeDecoration` with that shape.
- The child must supply its own background color; otherwise the gradient shows through entirely.

## Usage Examples

### Basic gradient border

```dart
const outerRadius = BorderRadius.all(
  Radius.circular(AuraSpacing.radiusXl),
);
final innerRadius = AuraGradientBorder.computeInnerRadius(outerRadius);

AuraGradientBorder(
  borderRadius: outerRadius,
  child: Container(
    decoration: BoxDecoration(
      color: AuraColors.surfaceRaised,
      borderRadius: innerRadius,
    ),
    padding: EdgeInsets.all(AuraSpacing.space20),
    child: Text('Bordered content'),
  ),
)
```

### With AuraBox as child

```dart
const outerRadius = BorderRadius.all(
  Radius.circular(AuraSpacing.radiusLg),
);
final innerRadius = AuraGradientBorder.computeInnerRadius(outerRadius);

AuraGradientBorder(
  borderRadius: outerRadius,
  child: AuraBox(
    color: AuraColors.surfaceRaised,
    borderRadius: innerRadius,
    padding: EdgeInsets.all(AuraSpacing.paddingCard),
    child: Text('Card with gradient border'),
  ),
)
```

### Custom gradient

```dart
const outerRadius = BorderRadius.all(
  Radius.circular(AuraSpacing.radiusMd),
);
final innerRadius = AuraGradientBorder.computeInnerRadius(outerRadius);

AuraGradientBorder(
  gradient: AuraGradients.progressFill,
  borderRadius: outerRadius,
  child: Container(
    decoration: BoxDecoration(
      color: AuraColors.surfaceDefault,
      borderRadius: innerRadius,
    ),
    padding: EdgeInsets.all(AuraSpacing.space16),
    child: Text('Custom gradient border'),
  ),
)
```

### Thicker stroke width

```dart
const outerRadius = BorderRadius.all(
  Radius.circular(AuraSpacing.radiusXl),
);
final innerRadius = AuraGradientBorder.computeInnerRadius(
  outerRadius,
  strokeWidth: 2.0,
);

AuraGradientBorder(
  strokeWidth: 2.0,
  borderRadius: outerRadius,
  child: Container(
    decoration: BoxDecoration(
      color: AuraColors.surfaceRaised,
      borderRadius: innerRadius,
    ),
    padding: EdgeInsets.all(AuraSpacing.space20),
    child: Text('Thick border'),
  ),
)
```

### Squircle shape

```dart
AuraGradientBorder(
  shape: ContinuousRectangleBorder(
    borderRadius: BorderRadius.circular(AuraSpacing.radiusXl),
  ),
  child: Container(
    decoration: ShapeDecoration(
      color: AuraColors.surfaceRaised,
      shape: ContinuousRectangleBorder(
        borderRadius: BorderRadius.circular(AuraSpacing.radiusLg),
      ),
    ),
    padding: EdgeInsets.all(AuraSpacing.space20),
    child: Text('Squircle border'),
  ),
)
```

## Inner Radius Calculation

The `computeInnerRadius` helper is essential for uniform border thickness. Without it, corners appear thicker than straight edges because the inner and outer radii share the same value.

The formula per corner: `innerRadius = max(0, outerRadius - strokeWidth)`.

Always pass the same `strokeWidth` to both `AuraGradientBorder` and `computeInnerRadius`:

```dart
const stroke = 2.0;
final inner = AuraGradientBorder.computeInnerRadius(outer, strokeWidth: stroke);
AuraGradientBorder(strokeWidth: stroke, borderRadius: outer, child: ...);
```

## Accessibility

- `AuraGradientBorder` is a decorative visual wrapper with no semantic role.
- It does not add a `Semantics` node. Accessibility is the responsibility of the child widget.
- The gradient border is purely decorative. Never rely on the border color alone to communicate state or meaning; pair with text or icons.

## Do / Don't

| Do | Don't |
|----|-------|
| Always use `computeInnerRadius` for the child's border radius | Copy the outer radius directly onto the child (causes uneven corners) |
| Pass the same `strokeWidth` to both the widget and `computeInnerRadius` | Use mismatched stroke values between widget and helper |
| Give the child its own opaque background | Omit the child's background (gradient bleeds through entirely) |
| Use `shape` for squircle or non-rectangular borders | Force `borderRadius` curves to approximate a squircle |
| Use `AuraGradients.borderSubtle` for standard card borders | Hardcode raw `LinearGradient` values when a token exists |
| Wrap interactive content with proper `Semantics` in the child | Rely on the gradient border to convey interactive state |

## Related Primitives and Components

| Widget | When to Use Instead |
|--------|-------------------|
| `AuraSurface` | When you need a full surface with elevation, background, and optional border |
| `AuraGlassMorphism` | When you need a frosted-glass backdrop blur effect rather than a gradient stroke |
| `AuraBox` | Commonly used as the child inside `AuraGradientBorder` to provide background and padding |
| `AuraButton` | Buttons manage their own border rendering; do not wrap in `AuraGradientBorder` |

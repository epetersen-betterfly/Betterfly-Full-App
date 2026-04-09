# AuraGlassMorphism

Frosted-glass visual wrapper that applies a backdrop blur and semi-transparent tinted overlay to any child widget. Designed for dark backgrounds where transparency creates visual depth.

**Do not use for:** interactive glass surfaces with refraction and specular highlights (use Liquid Glass), opaque card containers (use `AuraBox`), or theme-aware elevated surfaces (use `AuraSurface`).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `child` | `Widget` | | Yes | The content displayed inside the glass surface. |
| `blurSigma` | `double` | `AuraSpacing.blurDefault` | No | Blur intensity (Gaussian sigma). Defaults to 10.0. |
| `tintColor` | `Color` | `AuraColors.alphaWhite10` | No | Semi-transparent tint applied over the blurred area. |
| `borderColor` | `Color?` | `AuraColors.alphaWhite20` | No | Border color for the glass edge. Pass `null` to remove the border entirely. |
| `borderWidth` | `double` | `AuraSpacing.borderWidthThin` | No | Border stroke width. Defaults to 0.5 px. |
| `borderRadius` | `BorderRadiusGeometry` | `BorderRadius.zero` | No | Corner rounding of the glass surface. |
| `padding` | `EdgeInsetsGeometry` | `EdgeInsets.zero` | No | Internal padding between the glass edge and `child`. |
| `height` | `double?` | `null` | No | Optional fixed height. When `null`, the glass sizes to its content. |

## Design Tokens (Internals)

### Color Tokens

| Token | Hex / Value | Usage |
|-------|-------------|-------|
| `AuraColors.alphaWhite10` | 10% white (`0x1AFFFFFF`) | Default tint overlay on blurred area |
| `AuraColors.alphaWhite20` | 20% white (`0x33FFFFFF`) | Default border color |

### Spacing Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `AuraSpacing.blurDefault` | 10.0 sigma | Default backdrop blur intensity |
| `AuraSpacing.borderWidthThin` | 0.5 px | Default border stroke width |

Recommended radius tokens for the `borderRadius` property:

| Token | Value | Typical Context |
|-------|-------|-----------------|
| `AuraSpacing.radiusMd` | 12 px | Small glass cards, tooltips |
| `AuraSpacing.radiusBase` | 16 px | Standard glass cards, image overlays |
| `AuraSpacing.radiusLg` | 20 px | Larger glass panels, modals |

## Widget Tree

```
ClipRRect (resolvedRadius)
 └─ BackdropFilter (ImageFilter.blur sigmaX/Y: blurSigma)
     └─ AuraBox
         ├─ color: tintColor
         ├─ borderRadius: borderRadius
         ├─ border: Border.all(borderColor, borderWidth) or null
         ├─ padding: padding
         ├─ height: height
         ├─ clipBehavior: Clip.none  (ClipRRect already clips)
         └─ child: child
```

Key details:
- `ClipRRect` confines the blur to the rounded rectangle. Without it, the blur bleeds beyond the corners.
- `borderRadius` accepts `BorderRadiusGeometry`. If the value is directional (e.g. `BorderRadiusDirectional`), it is resolved via `Directionality.of(context)`.
- `AuraBox` handles the tinted container and optional border. The outer `ClipRRect` handles clipping, so `AuraBox.clipBehavior` is set to `Clip.none` to avoid redundant work.

## Usage Examples

### Default glass effect

```dart
AuraGlassMorphism(
  borderRadius: BorderRadius.circular(AuraSpacing.radiusBase),
  padding: EdgeInsets.all(AuraSpacing.space16),
  child: Text('Frosted content'),
)
```

### Stronger blur with custom tint

```dart
AuraGlassMorphism(
  blurSigma: 20.0,
  tintColor: AuraColors.alphaWhite20,
  borderColor: AuraColors.alphaWhite40,
  borderWidth: AuraSpacing.borderWidthDefault,
  borderRadius: BorderRadius.circular(AuraSpacing.radiusLg),
  child: Text('Stronger glass'),
)
```

### Borderless glass

```dart
AuraGlassMorphism(
  borderColor: null,
  borderRadius: BorderRadius.circular(AuraSpacing.radiusMd),
  padding: EdgeInsets.all(AuraSpacing.space12),
  child: Icon(AuraIcons.info, color: AuraColors.textInverseDefault),
)
```

### Fixed-height glass panel

```dart
AuraGlassMorphism(
  height: 120,
  borderRadius: BorderRadius.circular(AuraSpacing.radiusBase),
  padding: EdgeInsets.all(AuraSpacing.space16),
  child: Center(child: Text('Fixed height panel')),
)
```

### Layered on a dark background

```dart
Container(
  decoration: BoxDecoration(
    gradient: LinearGradient(
      colors: [AuraColors.green900, AuraColors.green950],
      begin: Alignment.topLeft,
      end: Alignment.bottomRight,
    ),
  ),
  child: AuraGlassMorphism(
    borderRadius: BorderRadius.circular(AuraSpacing.radiusLg),
    padding: EdgeInsets.all(AuraSpacing.space20),
    child: Column(
      children: [
        Text('Glass over gradient', style: AuraTextStyles.headingSm),
        SizedBox(height: AuraSpacing.space8),
        Text('Transparency adds depth', style: AuraTextStyles.bodyMd),
      ],
    ),
  ),
)
```

## Accessibility

- `AuraGlassMorphism` is a decorative visual primitive with no interactive behavior. It does not include a `Semantics` widget.
- Content inside the glass surface inherits its own accessibility properties. Ensure child widgets carry appropriate semantic labels.
- The frosted effect relies on transparency. Never use it as the sole method to convey meaning. Pair with text, icons, or color tokens that meet contrast requirements.
- On low-end devices or when "reduce transparency" is enabled at the OS level, the blur may degrade. Consider providing a fallback opaque surface for accessibility-sensitive contexts.

## Do / Don't

| Do | Don't |
|----|-------|
| Place on dark or image backgrounds where blur is visible | Use on solid light backgrounds (blur has no visible effect) |
| Pair with `AuraColors.alphaWhite*` tokens for tint and border | Hardcode raw `Color` values for tint or border |
| Use `AuraSpacing.radius*` tokens for `borderRadius` | Pass raw numeric literals for border radius |
| Wrap interactive content in its own `Semantics` node | Rely on the glass effect alone to communicate state |
| Choose `AuraGlassMorphism` for lightweight frosted glass | Use this when you need refraction or specular highlights (use Liquid Glass) |
| Set `borderColor: null` to remove borders cleanly | Set `borderColor: Colors.transparent` (wastes a paint call) |

## Related Primitives and Components

| Widget | When to Use Instead |
|--------|-------------------|
| `AuraBox` | Opaque or semi-transparent container without backdrop blur |
| `AuraSurface` | Theme-aware elevated surface for cards and sheets |
| `AuraGradientBorder` | Gradient stroke effect without blur |
| Liquid Glass (`AuraGlassProvider` + `AuraGlassContainer`) | GPU shader glass with refraction, specular highlights, and chromatic aberration |

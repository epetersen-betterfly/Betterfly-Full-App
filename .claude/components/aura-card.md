# AuraCard

A container component with three visual variants: white (raised), dark (inverse), and gradient (custom fill). All variants include a subtle border. Set `glass: true` to layer a frosted backdrop-blur effect on any variant.

**Do not use for:** interactive tappable surfaces (use `AuraListItem` or wrap in `GestureDetector`), image-only containers (use `AuraBox` directly), or full-screen backgrounds (use scaffold-level surfaces).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Enum: `AuraCardVariant`

| Value | Background | Border | Use Case |
|-------|-----------|--------|----------|
| `white` | White / raised | 5% black | Home sections, challenges, health, wishlist |
| `dark` | Dark green | 10% white | Onboarding callouts, featured rewards, benefits |
| `gradient` | Custom gradient | 5% black | Todo cards, BetterFlies balance, reward tier |

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `child` | `Widget` | | Yes | The card's content |
| `variant` | `AuraCardVariant` | `.white` | No | Visual variant controlling background and border |
| `gradient` | `LinearGradient?` | `null` | No | Gradient fill. Required when variant is `.gradient`, ignored otherwise. |
| `glass` | `bool` | `false` | No | Applies a frosted backdrop-blur effect via `AuraGlassMorphism` |
| `height` | `double?` | `null` | No | Fixed height. When `null`, the card sizes to its content. |
| `padding` | `EdgeInsetsGeometry?` | `null` | No | Overrides the default 20 px padding |
| `borderRadius` | `BorderRadiusGeometry?` | `null` | No | Overrides the default 24 px corner radius |
| `clipBehavior` | `Clip` | `.antiAlias` | No | Clip behavior of the underlying container |
| `semanticLabel` | `String?` | `null` | No | Screen reader label. Wraps the card in `Semantics` when provided. |

## Design Tokens (Internals)

### Color Resolution

Each variant resolves its background and border independently:

| Variant | Background Token | Hex | Border Token | Border Hex |
|---------|-----------------|-----|-------------|------------|
| White | `AuraColors.surfaceRaised` | #FFFFFF (white) | `AuraColors.alphaBlack5` | #000000 at 5% opacity |
| Dark | `AuraColors.surfaceInverse` | #042914 (green950) | `AuraColors.alphaWhite10` | #FFFFFF at 10% opacity |
| Gradient | Caller-supplied `LinearGradient` | varies | `AuraColors.alphaBlack5` | #000000 at 5% opacity |

### Spacing Tokens

| Token | Resolved Value | Usage |
|-------|---------------|-------|
| `AuraSpacing.paddingCard` | 20 px | Default content padding (all sides) |
| `AuraSpacing.radiusXl` | 24 px | Default corner radius |

### Glass Modifier

When `glass: true`, the card is wrapped in `AuraGlassMorphism` with matching `borderRadius` and `EdgeInsets.zero` padding. The glass layer inherits the card's `height` if set.

## Widget Tree

```
[if semanticLabel] Semantics (label, container: true, excludeSemantics: true)
 └─ [if glass] AuraGlassMorphism (borderRadius, padding: zero, height)
     └─ AuraBox (variant-specific config)
         ├─ height: height
         ├─ clipBehavior: antiAlias (white/gradient) or hardEdge (dark)
         ├─ padding: padding ?? 20px
         ├─ color / gradient: variant-dependent
         ├─ borderRadius: borderRadius ?? 24px
         ├─ border: variant-dependent
         └─ child
```

Key details:
- `AuraBox` is the shared primitive for all three variants. Only `color`/`gradient` and `border` differ.
- The dark variant forces `Clip.hardEdge` regardless of the `clipBehavior` property.
- `Semantics` wrapping is conditional: only applied when `semanticLabel` is non-null.
- Glass wrapping is also conditional: only applied when `glass` is `true`.

## Usage Examples

### Default white card

```dart
AuraCard(
  child: Text('Welcome back'),
)
```

### Dark callout with fixed height

```dart
AuraCard(
  variant: AuraCardVariant.dark,
  height: 200,
  child: Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      Text('Featured Reward', style: AuraTextStyles.headingSm),
      Text('Earn 500 BetterFlies', style: AuraTextStyles.bodyMd),
    ],
  ),
)
```

### Gradient card

```dart
AuraCard(
  variant: AuraCardVariant.gradient,
  gradient: LinearGradient(
    colors: [AuraColors.surfaceDarkMid, AuraColors.surfaceDarkAlt],
  ),
  child: Text('Balance: 1,200'),
)
```

### Glass effect

```dart
AuraCard(
  glass: true,
  child: Text('Frosted content'),
)
```

### Custom padding and radius

```dart
AuraCard(
  padding: EdgeInsets.symmetric(
    horizontal: AuraSpacing.space24,
    vertical: AuraSpacing.space16,
  ),
  borderRadius: BorderRadius.circular(AuraSpacing.radiusMd),
  child: Text('Compact card'),
)
```

### With semantic label

```dart
AuraCard(
  semanticLabel: 'Daily challenge progress',
  child: Column(
    children: [
      Text('Steps Today'),
      Text('8,432 / 10,000'),
    ],
  ),
)
```

## Accessibility

- When `semanticLabel` is provided, the card is wrapped in `Semantics(label:, container: true, excludeSemantics: true)`.
- When `semanticLabel` is `null`, no `Semantics` wrapper is added; screen readers will traverse child content directly.
- `AuraCard` is a non-interactive container. If you need a tappable card, wrap it in `GestureDetector` or `InkWell` and add `Semantics(button: true)` yourself.
- Provide `semanticLabel` whenever child content is complex or non-obvious to screen readers (e.g., a card with only icons or images).

## Do / Don't

| Do | Don't |
|----|-------|
| Use `variant: .dark` on light page backgrounds for visual contrast | Put a dark card inside a dark scaffold (low contrast) |
| Pass `gradient` when using `AuraCardVariant.gradient` | Omit `gradient` with the gradient variant (triggers assertion) |
| Set `glass: true` over images or dark backgrounds where blur is visible | Apply glass on a plain white background (effect is invisible) |
| Provide `semanticLabel` for cards with non-text content | Rely solely on child widgets for accessibility on complex cards |
| Use `AuraSpacing` tokens when overriding `padding` or `borderRadius` | Hardcode raw numeric values for padding or radius |
| Let the card size to content by omitting `height` | Force a fixed height when content length varies |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraBox` | Low-level container primitive without card-specific defaults |
| `AuraGlassMorphism` | Standalone frosted-glass effect without card semantics |
| `AuraListItem` | Interactive tappable row in a list |
| `AuraAlert` | Contextual feedback messages (success, error, warning) |
| `AuraSurface` | Full-width background surfaces at the scaffold level |

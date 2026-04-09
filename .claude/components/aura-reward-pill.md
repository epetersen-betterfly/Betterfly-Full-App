# AuraRewardPill

Pill-shaped indicator that displays a label, currency image, and numeric counter. Designed for the app bar centre slot to show progress toward the next reward. Switches to a special gradient layout with a gift icon when a reward is claimable.

**Do not use for:** generic status badges (use `AuraTag`), primary actions (use `AuraButton`), or standalone icon taps (use `AuraIconButton`).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Visual States

The pill has three visual states controlled by the `onDark` and `claimable` flags:

| State | Trigger | Layout | Background |
|-------|---------|--------|------------|
| Default (light) | `onDark: false, claimable: false` | label + currency + count | White fill with gradient border |
| Default (dark) | `onDark: true, claimable: false` | label + currency + count | Transparent with white-alpha border |
| Claimable | `claimable: true` | gift icon + label | Lime-to-emerald gradient fill |

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `label` | `String` | `'Next reward'` | No | Text displayed before the currency icon |
| `count` | `String` | `'789'` | No | Numeric counter displayed after the currency icon |
| `onDark` | `bool` | `false` | No | Set `true` on dark surfaces for the transparent variant |
| `claimable` | `bool` | `false` | No | Set `true` to show the claimable gradient layout |
| `onTap` | `VoidCallback?` | `null` | No | Tap handler. Pass `null` to disable interaction. |
| `semanticLabel` | `String?` | `null` | No | Screen reader label; falls back to `'$label $count'` (or just `label` when claimable) |

## Design Tokens (Internals)

### Color Resolution

Each variant resolves its own set of color tokens:

| Variant | Text Token | Base Scale | Hex |
|---------|-----------|------------|-----|
| Light | `AuraColors.textPrimary` | green950 | #042914 |
| Dark | `AuraColors.textInverse` | white | #FFFFFF |
| Claimable (label) | `AuraColors.textPrimary` | green950 | #042914 |
| Claimable (icon) | `AuraColors.statusSuccessDark` | emerald900 | #034F24 |

| Variant | Surface / Border Token | Hex / Value |
|---------|----------------------|-------------|
| Light surface | `AuraColors.surfaceRaised` | #FFFFFF |
| Light border | `AuraGradientBorder` primitive | Gradient stroke |
| Dark border | `AuraColors.alphaWhite20` | 20% white |
| Claimable fill | `AuraGradients.special` | lime500 to emerald500 |

### Typography Resolution

Both the label and count use the same style, with color overridden per variant:

| Token | Font | Weight | Size | Line Height | Letter Spacing |
|-------|------|--------|------|-------------|----------------|
| `AuraTextStyles.labelMd` | Inter | 500 (medium) | 14 px | 100% | -0.14 px |

### Spacing Tokens

| Token | Value | Usage in Component |
|-------|-------|--------------------|
| `AuraSpacing.space4` | 4 px | Gap between label/currency and currency/count |
| `AuraSpacing.space14` | 14 px | Horizontal padding inside the pill |
| `AuraSpacing.space40` | 40 px | Fixed pill height |
| `AuraSpacing.radiusFull` | 100 px | Fully rounded border radius |
| `AuraSpacing.iconSm` | 16 px | Gift icon size (claimable state) |
| `AuraSpacing.iconSmMd` | 20 px | Currency image size (default states) |

### Assets

| Token | Type | Usage |
|-------|------|-------|
| `AuraIllustrations.bfCurrency` | Image asset | Betterfly currency coin (default states) |
| `AuraIcons.gift` | Icon | Gift icon (claimable state) |

## Widget Tree

```
Semantics (button: onTap != null, label: semanticLabel ?? computed, excludeSemantics: true)
 └─ Material (transparency)
     └─ InkWell (onTap, borderRadius: radiusFull)
         ├─ [light]     AuraGradientBorder → Container (surfaceRaised, space40, space14 padding)
         │                └─ Row: Text(label) + SizedBox(4) + Image(bfCurrency) + SizedBox(4) + Text(count)
         ├─ [dark]      Container (transparent, alphaWhite20 border, space40, space14 padding)
         │                └─ Row: Text(label) + SizedBox(4) + Image(bfCurrency) + SizedBox(4) + Text(count)
         └─ [claimable] AuraBox (AuraGradients.special) → Container (space40, space14 padding)
                          └─ Row: Icon(gift) + SizedBox(4) + Text(label)
```

Key details:
- All three variants share `MainAxisSize.min`, so the pill only takes the width it needs.
- The light variant wraps its container in `AuraGradientBorder` (a primitive) for the gradient stroke.
- The claimable variant uses `AuraBox` (a primitive) for the gradient background fill.
- `Material(transparency)` is required for `InkWell` ripple to render without a background.

## Usage Examples

### Default (light surface)

```dart
AuraRewardPill(
  label: 'Next reward',
  count: '789',
  onTap: () => navigateToRewards(),
)
```

### On a dark surface

```dart
AuraRewardPill(
  label: 'Next reward',
  count: '789',
  onDark: true,
  onTap: () => navigateToRewards(),
)
```

### Claimable (single reward)

```dart
AuraRewardPill(
  label: 'Claim reward',
  claimable: true,
  onTap: () => claimReward(),
)
```

### Claimable (multiple rewards)

```dart
AuraRewardPill(
  label: 'Claim 3 rewards',
  claimable: true,
  onTap: () => claimRewards(),
)
```

### In an app bar

```dart
AuraAppBar(
  title: AuraRewardPill(
    label: 'Next reward',
    count: '1,200',
    onTap: () => navigateToRewards(),
  ),
)
```

### Disabled

```dart
const AuraRewardPill(
  label: 'Next reward',
  count: '789',
  onTap: null, // renders without tap handler
)
```

## Accessibility

- Wraps content in `Semantics(button: onTap != null, excludeSemantics: true)`.
- `semanticLabel` falls back to `'$label $count'` for default states and just `label` for the claimable state.
- Provide a custom `semanticLabel` when the default concatenation is unclear to screen readers.
- Pill height is 40 px, which is below the 48 px minimum touch target. Width typically compensates, but verify in narrow layouts.
- State is conveyed through both visual appearance and text content (label changes from "Next reward" to "Claim reward"), so color is not the sole indicator.

## Do / Don't

| Do | Don't |
|----|-------|
| Use in the app bar centre slot for reward progress | Use as a generic badge or tag (use `AuraTag`) |
| Set `onDark: true` when placed on dark surfaces | Rely on `onDark` for automatic theme switching |
| Set `claimable: true` when a reward is ready to claim | Manually recreate the gradient with raw values |
| Provide `semanticLabel` when the label + count combination is ambiguous | Use for primary call-to-action flows (use `AuraButton`) |
| Use `AuraGradientBorder` through this component (it handles it internally) | Import `AuraGradientBorder` separately to wrap this pill |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraButton` | Primary or secondary call-to-action buttons |
| `AuraTag` | Non-interactive status labels or badges |
| `AuraIconButton` | Icon-only tappable actions |
| `AuraAppBar` | Parent container where this pill is typically placed |
| `AuraGradientBorder` | Primitive used internally for the light variant stroke |
| `AuraBox` | Primitive used internally for the claimable gradient fill |

# AuraProgress

Five progress and loading widgets: a continuous bar, a segmented bar, a circular ring, an indeterminate spinner, and a skeleton shimmer placeholder. All share the same `AuraProgressBarColor` gradient palette for visual consistency across determinate indicators.

**Do not use for:** interactive sliders (use a `Slider` or custom component), status labels (use `AuraTag`), or animated celebrations (use `AuraCelebratoryMoment`).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Shared Enum: `AuraProgressBarColor`

| Value | Gradient Token | Use Case |
|-------|----------------|----------|
| `primary` | `AuraGradients.progress` | Default progress, achievements, completion indicators |
| `dark` | `AuraGradients.progressDark` / `progressDarkOnDark` | Muted progress on light surfaces (swaps on dark) |
| `teal` | `AuraGradients.accent` | Secondary progress, engagement indicators |
| `warm` | `AuraGradients.warmAccent` | Social progress, engagement streaks |

### AuraProgressBar

Continuous horizontal bar with gradient fill. Value animates between states.

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `value` | `double` | | Yes | Progress 0.0 to 1.0 (clamped) |
| `size` | `AuraProgressBarSize` | `.small` | No | Bar height variant |
| `color` | `AuraProgressBarColor` | `.primary` | No | Gradient theme |
| `onDark` | `bool` | `false` | No | Set `true` on dark surfaces for correct track/border colors |
| `semanticLabel` | `String?` | `null` | No | Screen reader label; falls back to "Progress" |

**Sizes:**

| Value | Height | Use Case |
|-------|--------|----------|
| `small` | 8 px (`AuraSpacing.space8`) | Standard inline progress, form steps |
| `large` | 36 px (9 DU, off-scale) | Featured progress, hero achievement meters |

### AuraSegmentedProgressBar

Discrete-segment bar with gaps. Segments snap to fully filled or empty (no partial fills). The gradient spans the full bar width, visible through each filled segment for a cohesive color sweep.

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `value` | `double` | | Yes | Progress 0.0 to 1.0 (segments fill discretely) |
| `segments` | `AuraSegmentedProgressBarSegments` | `.three` | No | Number of segments |
| `color` | `AuraProgressBarColor` | `.primary` | No | Gradient theme |
| `onDark` | `bool` | `false` | No | Dark surface mode |
| `semanticLabel` | `String?` | `null` | No | Screen reader label; falls back to "Segmented progress" |

**Segment counts:**

| Value | Count | Use Case |
|-------|-------|----------|
| `three` | 3 | Short workflows, ternary status (low / medium / high) |
| `five` | 5 | Standard step indicators, rating-style progress |
| `seven` | 7 | Weekly trackers, multi-step onboarding |
| `nine` | 9 | Granular progress, detailed step sequences |

Filled count is `floor(value * segmentCount)`, except at `value == 1.0` where all segments fill.

### AuraProgressRing

Circular determinate indicator with a sweep gradient. Place a `child` widget in the centre (typically an icon or label).

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `value` | `double` | | Yes | Progress 0.0 to 1.0 (clamped) |
| `size` | `AuraProgressRingSize` | `.medium` | No | Ring diameter |
| `color` | `AuraProgressBarColor` | `.primary` | No | Gradient theme |
| `onDark` | `bool` | `false` | No | Dark surface mode |
| `child` | `Widget?` | `null` | No | Centre content (icon, text, etc.) |
| `semanticLabel` | `String?` | `null` | No | Screen reader label; falls back to "Progress" |

**Sizes:**

| Value | Diameter | Stroke | Use Case |
|-------|----------|--------|----------|
| `small` | 40 px (`AuraSpacing.space40`) | 8 px | Compact inline indicators |
| `medium` | 58 px (off-scale) | 8 px | Mission cards, dashboard widgets |
| `large` | 80 px (off-scale) | 8 px | Hero progress, featured achievements |

### AuraProgressSpinner

Indeterminate circular loading indicator with continuous rotation.

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `size` | `AuraProgressSpinnerSize` | `.medium` | No | Spinner diameter |
| `color` | `Color?` | `null` | No | Custom color override |
| `onDark` | `bool` | `false` | No | Dark surface mode |
| `semanticLabel` | `String?` | `null` | No | Screen reader label; falls back to "Loading" |

**Sizes:**

| Value | Diameter | Token | Use Case |
|-------|----------|-------|----------|
| `small` | 16 px | `AuraSpacing.iconSm` | Inline loading, button loading states |
| `medium` | 24 px | `AuraSpacing.iconMd` | Standard loading, card loading |
| `large` | 48 px | `AuraSpacing.heightMd` | Full-screen loading, page transitions |

**Default colors:** `AuraColors.interactivePrimaryDefault` on light, `AuraColors.iconInverse` on dark.

### AuraSkeleton

Shimmer placeholder for skeleton loading states. Animates a highlight sweep across a muted surface.

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `width` | `double` | `double.infinity` | No | Skeleton width |
| `height` | `double` | `AuraSpacing.space16` (16 px) | No | Skeleton height |
| `borderRadius` | `BorderRadiusGeometry` | `radiusSm` | No | Corner rounding |
| `onDark` | `bool` | `false` | No | Dark surface mode |

## Design Tokens (Internals)

### Track and Border Colors

| Context | Track Token | Border Token |
|---------|-------------|--------------|
| Light surface | `AuraColors.surfaceDisabled` | `AuraColors.green950Alpha8` |
| Dark surface | `AuraColors.stateDisabledDarkBg` | `AuraColors.alphaWhite8` |
| Ring track (light) | `AuraColors.borderSubtle` | n/a |
| Ring track (dark) | `AuraColors.stateDisabledDarkBg` | n/a |

Border width for bars: `AuraSpacing.borderWidth075` (0.75 px). All bars and segments use `AuraSpacing.radiusFull` for fully rounded corners.

### Skeleton Shimmer Colors

| Context | Base | Highlight |
|---------|------|-----------|
| Light | `AuraColors.green950Alpha4` | `AuraColors.green950Alpha12` |
| Dark | `AuraColors.stateDisabledDarkBg` | `AuraColors.alphaWhite20` |

### Motion Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `AuraMotion.durationNormal` | 200 ms | Bar fill animation duration |
| `AuraMotion.easeInOut` | `Curves.easeInOut` | Bar fill animation curve |
| `AuraMotion.durationSpinner` | 1000 ms | Spinner full rotation cycle |
| `AuraMotion.durationXSlow` | 500 ms (x3 = 1500 ms) | Skeleton shimmer sweep period |

## Widget Trees

**AuraProgressBar:** `Semantics` > `ClipRRect(radiusFull)` > `Container(height, track bg, 0.75px border)` > `Align(centerLeft)` > `AnimatedFractionallySizedBox(durationNormal, easeInOut, widthFactor)` > `Container(gradient fill)`.

**AuraSegmentedProgressBar:** `Semantics` > `SizedBox(space8)` > `Row` of `Expanded` containers (filled segments get a gradient slice, empty segments get disabled bg + border), separated by `SizedBox(space4)` gaps.

**AuraProgressRing:** `Semantics` > `SizedBox(diameter)` > `Stack(center)` > `CustomPaint(_ProgressRingPainter)` + optional `child`. The painter draws a track circle, a `SweepGradient` arc from 12 o'clock, and round caps at start/end points.

**AuraProgressSpinner:** `Semantics` > `AnimatedBuilder(rotation)` > `SizedBox(diameter)` > `CustomPaint(_SpinnerPainter)`. Draws a 3/4 arc with round caps. Uses `SingleTickerProviderStateMixin` with `repeat()`.

**AuraSkeleton:** `Semantics` > `AnimatedBuilder(shimmer phase)` > `Container(width, height, borderRadius, sliding LinearGradient)`. Duration is `durationXSlow * 3` (1500 ms) with `repeat()`.

## Usage Examples

### Basic progress bar

```dart
AuraProgressBar(
  value: 0.65,
)
```

### Large warm-themed bar

```dart
AuraProgressBar(
  value: 0.4,
  size: AuraProgressBarSize.large,
  color: AuraProgressBarColor.warm,
)
```

### Segmented bar (5 steps, 3 complete)

```dart
AuraSegmentedProgressBar(
  value: 0.6, // fills 3 of 5 segments
  segments: AuraSegmentedProgressBarSegments.five,
)
```

### Ring with centre icon

```dart
AuraProgressRing(
  value: 0.75,
  child: Icon(Icons.directions_run, size: AuraSpacing.iconSm),
)
```

### Spinner and skeleton

```dart
// Indeterminate loading
AuraProgressSpinner(size: AuraProgressSpinnerSize.large)

// Skeleton placeholder row
Column(
  children: [
    AuraSkeleton(width: double.infinity, height: AuraSpacing.space16),
    SizedBox(height: AuraSpacing.space8),
    AuraSkeleton(width: 200, height: AuraSpacing.space16),
  ],
)
```

## Accessibility

- **Bar and Ring:** wrapped in `Semantics(value: "$percentage% complete", label: ..., excludeSemantics: true)`. The label defaults to "Progress" or "Segmented progress".
- **Segmented Bar:** semantic value includes segment count, e.g. "66% complete (2 of 3)".
- **Spinner:** `Semantics(label: "Loading", excludeSemantics: true)`. No value, as progress is indeterminate.
- **Skeleton:** `Semantics(label: "Loading content", excludeSemantics: true)`.
- All widgets are display-only (non-interactive), so touch target and focus order requirements do not apply.
- Provide a custom `semanticLabel` when the default is ambiguous in context (e.g. "Mission progress" instead of "Progress").

## Do / Don't

| Do | Don't |
|----|-------|
| Use `AuraProgressBar` for determinate, continuous progress | Use for indeterminate loading (use `AuraProgressSpinner`) |
| Use `AuraSegmentedProgressBar` when discrete steps matter | Use segmented bar for smooth/continuous progress |
| Use `AuraProgressRing` when space is constrained or a centre icon adds context | Nest a ring inside another ring |
| Set `onDark: true` on dark surfaces for all five widgets | Rely on `onDark` for theme switching (use `AuraColorScheme`) |
| Use `AuraSkeleton` to hold layout space during async loads | Show a spinner where a skeleton layout would reduce layout shift |
| Provide `semanticLabel` when multiple progress indicators appear on one screen | Leave all indicators with the default "Progress" label |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraButton` (loading state) | Inline button loading indicator (wraps spinner internally) |
| `AuraTag` | Static status labels without progress animation |
| `AuraCelebratoryMoment` | Animated celebrations when progress reaches 100% |
| `AuraChip` | Discrete step/filter selection (interactive, not progress) |

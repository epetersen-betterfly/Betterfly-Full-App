# AuraCarousel

A `PageView`-based swipe gallery with optional animated dot indicators and edge-bleed scrolling. Each card peeks from the edges, creating a horizontal scroll experience where items are clipped by the screen rather than the carousel container.

**Do not use for:** vertical scrolling lists (use `ListView`), single full-screen pages (use `PageView` directly), or tab-based navigation (use `AuraBottomNavBar`).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `children` | `List<Widget>` | | Yes | The carousel pages |
| `height` | `double` | | Yes | Height of the carousel, required to constrain the `PageView` |
| `showIndicators` | `bool` | `true` | No | Whether to show dot indicators below the carousel |
| `viewportFraction` | `double` | `0.92` | No | Fraction of the viewport each page occupies. Values below 1.0 allow adjacent cards to peek. |
| `childPadding` | `EdgeInsets` | `horizontal: 6` | No | Horizontal padding per child, controls the gap between cards |
| `onPageChanged` | `ValueChanged<int>?` | `null` | No | Called when the active page changes |
| `autoPlay` | `bool` | `false` | No | Whether the carousel auto-advances through pages |
| `autoPlayInterval` | `Duration` | `5 seconds` | No | Time between auto-play page transitions |
| `onDark` | `bool` | `false` | No | Set `true` on dark surfaces for correct indicator colors |
| `padEnds` | `bool` | `true` | No | Whether first and last pages are centred. Set `false` to align flush against the leading edge. |
| `semanticLabel` | `String?` | `null` | No | Screen reader label. Falls back to `'Carousel'`. |

## Design Tokens (Internals)

### Indicator Colors

| Condition | Token | Base Scale | Hex |
|-----------|-------|------------|-----|
| Active, light surface | `AuraColors.interactivePrimaryDefault` | green950 | `#042914` |
| Active, dark surface | `AuraColors.interactivePrimaryOnDefault` | white | `#FFFFFF` |
| Inactive, light surface | `AuraColors.borderDefault` | neutral400 | `#D4D2CB` |
| Inactive, dark surface | `AuraColors.alphaWhite20` | 20% white | `#33FFFFFF` |

### Spacing Tokens

| Token | Resolved Value | Usage in Component |
|-------|----------------|--------------------|
| `AuraSpacing.space12` | 12 px | Gap between carousel body and indicator row |
| `AuraSpacing.space8` | 8 px | Gap between indicator dots; inactive dot width and height |
| `AuraSpacing.space24` | 24 px | Active indicator width (elongated pill) |
| `AuraSpacing.radiusFull` | 100 px | Indicator dot border radius (full pill) |

### Motion Tokens

| Token | Resolved Value | Usage in Component |
|-------|----------------|--------------------|
| `AuraMotion.durationNormal` | 200 ms | Auto-play page transition animation |
| `AuraMotion.durationFast` | 100 ms | Indicator dot resize and color animation |
| `AuraMotion.easeInOut` | `Curves.easeInOut` | Curve for both page and indicator animations |

## Widget Tree

```
Semantics (label: semanticLabel ?? 'Carousel', container: true)
 └─ Column (mainAxisSize: min)
     ├─ SizedBox (height: height)
     │   └─ NotificationListener<ScrollNotification>
     │       └─ PageView.builder (viewportFraction, clipBehavior: none, padEnds)
     │           └─ [per item] Padding (childPadding)
     │               └─ children[index]
     ├─ [if showIndicators && length > 1] SizedBox (space12)
     └─ [if showIndicators && length > 1] Row (center)
         └─ [per dot] AnimatedContainer (durationFast, easeInOut)
             ├─ active: width=space24, height=space8, color=activeIndicatorColor
             └─ inactive: width=space8, height=space8, color=inactiveIndicatorColor
```

Key details:
- `PageView` uses `BouncingScrollPhysics` for iOS-style overscroll.
- `Clip.none` on the `PageView` enables the edge-bleed effect where cards extend beyond the carousel bounds.
- When `padEnds` is `false`, a `ScrollNotification` listener forces the indicator to the last page when scroll reaches max extent, because `onPageChanged` may not fire for the final page.
- Auto-play uses a `Timer.periodic` that calls `animateToPage` with `durationNormal` and `easeInOut`. The timer is cancelled and recreated when `autoPlay` or `autoPlayInterval` change.

## Usage Examples

### Basic carousel

```dart
AuraCarousel(
  height: 416,
  children: [
    AuraCard(child: Text('Card 1')),
    AuraCard(child: Text('Card 2')),
    AuraCard(child: Text('Card 3')),
  ],
)
```

### Without indicators

```dart
AuraCarousel(
  height: 300,
  showIndicators: false,
  children: cards,
)
```

### Edge-bleed (flush leading edge)

```dart
AuraCarousel(
  height: 200,
  padEnds: false,
  viewportFraction: 0.85,
  children: narrowCards,
)
```

### Auto-play with custom interval

```dart
AuraCarousel(
  height: 416,
  autoPlay: true,
  autoPlayInterval: const Duration(seconds: 3),
  children: promoCards,
)
```

### On a dark surface

```dart
Container(
  color: AuraColors.surfaceInverse,
  child: AuraCarousel(
    height: 300,
    onDark: true,
    children: darkCards,
  ),
)
```

### Listening to page changes

```dart
AuraCarousel(
  height: 416,
  onPageChanged: (index) {
    analytics.trackPageView('carousel_page_$index');
  },
  children: onboardingPages,
)
```

## Accessibility

- Wraps the entire carousel in `Semantics(label: ..., container: true)`.
- `semanticLabel` falls back to `'Carousel'`. Provide a descriptive label when context matters (e.g., `semanticLabel: 'Featured promotions carousel'`).
- Active indicator uses both shape (elongated pill vs. small circle) and color to convey the current page, satisfying color independence requirements.
- Swipe gestures are handled by `PageView`, which supports VoiceOver/TalkBack navigation natively.
- Auto-play has no built-in pause mechanism. Consider disabling `autoPlay` when `MediaQuery.disableAnimations` is `true` for users who prefer reduced motion.

## Do / Don't

| Do | Don't |
|----|-------|
| Provide a descriptive `semanticLabel` for the carousel's purpose | Leave the default `'Carousel'` label when the content is specific |
| Use `padEnds: false` for narrow-card layouts that should align to the leading edge | Set `padEnds: false` on full-width card layouts (the first card will look off-centre) |
| Disable `autoPlay` for users with reduced motion preferences | Auto-play without a way for users to pause |
| Keep the number of children reasonable (under ~10) for usability | Use a carousel for long lists of content (use a scrollable list instead) |
| Set `onDark: true` when placing on dark surfaces | Rely on `onDark` for app-wide theming (use `AuraColorScheme`) |
| Use `onPageChanged` for analytics or syncing external state | Rebuild the carousel inside `onPageChanged` (causes scroll reset) |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraCard` | Common child widget placed inside each carousel page |
| `AuraBottomSheet` | Scrollable content in a modal overlay |
| `AuraListItem` | Vertical lists of tappable rows |
| `AuraBox` | Static container when swiping is not needed |

# AuraLimitedOfferCard

A promotional card displaying a product offer with pricing, an optional boost badge, a graphic area, and a full-width CTA button with an embedded countdown timer. Use for time-sensitive offers where urgency drives conversion.

**Do not use for:** generic content cards (use `AuraCard`), non-promotional info displays, or actions without a time constraint.

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `title` | `String` | | Yes | The product or offer title (e.g. "Life Insurance") |
| `priceLabel` | `String?` | `null` | No | Small label above the price (e.g. "As low as") |
| `price` | `String` | | Yes | The current price text (e.g. "\$8/month") |
| `originalPrice` | `String?` | `null` | No | Original price shown with strikethrough (e.g. "\$12") |
| `boostLabel` | `String?` | `null` | No | Label for the boost badge. Hidden when `null`. |
| `boostLeading` | `Widget?` | `null` | No | Optional leading widget in the boost badge (e.g. an icon) |
| `ctaLabel` | `String` | | Yes | The CTA button label (e.g. "Complete Registration") |
| `countdownDuration` | `Duration` | | Yes | Duration for the countdown timer in the CTA pill |
| `countdownPrefix` | `String?` | `null` | No | Text prefix for the countdown (e.g. "Expires in") |
| `onPressed` | `VoidCallback?` | `null` | No | Called when the CTA button is tapped |
| `onCountdownComplete` | `VoidCallback?` | `null` | No | Called when the countdown reaches zero |
| `graphic` | `Widget?` | `null` | No | Custom widget for the graphic area. Shows a placeholder when `null`. |
| `semanticLabel` | `String?` | `null` | No | Screen reader label; falls back to `title` |

## Design Tokens (Internals)

### Color Resolution

| Element | Token | Base Scale | Hex |
|---------|-------|------------|-----|
| Card background | `AuraColors.surfaceRaised` | white | #FFFFFF |
| Card border | `AuraColors.borderSubtle` | neutral200 | #EBE9E1 |
| Title and price text | `AuraColors.textPrimary` | green950 | #042914 |
| Price label and original price | `AuraColors.textSecondary` | neutral700 | #737168 |
| CTA button background | `AuraColors.interactivePrimaryDefault` | green950 | #042914 |
| CTA button text | `AuraColors.interactivePrimaryOnDefault` | white | #FFFFFF |
| Placeholder graphic fill | `AuraColors.surfaceSunken` | neutral300 | #DFDED8 |

### Typography Resolution

| Element | Token | Font | Weight | Size | Line Height | Letter Spacing |
|---------|-------|------|--------|------|-------------|----------------|
| Title | `AuraTextStyles.labelMdStrong` | Inter | 600 | 14 px | 120% | -0.154 px |
| Price label, original price | `AuraTextStyles.labelSmLight` | Inter | 400 | 12 px | 100% | -0.24 px |
| Price, CTA label | `AuraTextStyles.labelMd` | Inter | 500 | 14 px | 100% | -0.14 px |

Note: the original price text applies `TextDecoration.lineThrough` with `decorationColor` matching `textSecondary`.

### Spacing Tokens

| Token | Value | Usage in Component |
|-------|-------|--------------------|
| `AuraSpacing.space4` | 4 px | Price row gaps (between label/price/original) |
| `AuraSpacing.space6` | 6 px | Gap between CTA label and countdown pill |
| `AuraSpacing.space8` | 8 px | Title-to-price gap, CTA vertical padding |
| `AuraSpacing.space12` | 12 px | Boost badge top margin |
| `AuraSpacing.space16` | 16 px | Card padding, top-to-CTA gap, text-to-graphic gap |
| `AuraSpacing.radiusXl` | 24 px | Card border radius |
| `AuraSpacing.radiusXxl` | 32 px | CTA button border radius |
| `AuraSpacing.radiusLg` | 20 px | Placeholder graphic border radius |
| `AuraSpacing.borderWidthDefault` | 1 px | Card border width |

## Widget Tree

```
Semantics (label: semanticLabel ?? title, container: true)
 └─ AuraBox (surfaceRaised, radiusXl, borderSubtle border, space16 padding)
     └─ Column (mainAxisSize: min)
         ├─ IntrinsicHeight
         │   └─ Row (crossAxisAlignment: center)
         │       ├─ Expanded → Column (start, center)
         │       │   ├─ Text (title, labelMdStrong + textPrimary)
         │       │   ├─ SizedBox (space8)
         │       │   ├─ Row (baseline-aligned)
         │       │   │   ├─ [if priceLabel] Text (labelSmLight + textSecondary) + SizedBox(space4)
         │       │   │   ├─ Text (price, labelMd + textPrimary)
         │       │   │   └─ [if originalPrice] SizedBox(space4) + Text (labelSmLight + lineThrough)
         │       │   └─ [if boostLabel] SizedBox(space12) + AuraBadge(filled, secondary, small)
         │       ├─ SizedBox (space16)
         │       └─ graphic ?? Container (93x93, surfaceSunken, radiusLg)
         ├─ SizedBox (space16)
         └─ Semantics (button: true, label: ctaLabel, excludeSemantics: true)
             └─ Material (transparency)
                 └─ InkWell (onTap: onPressed, radiusXxl)
                     └─ Container (full-width, interactivePrimaryDefault, radiusXxl)
                         └─ Row (center)
                             ├─ Flexible → Text (ctaLabel, labelMd + interactivePrimaryOnDefault)
                             ├─ SizedBox (space6)
                             └─ AuraCountdownPill (prefix, duration, onComplete)
```

Key details:
- `AuraBox` is a primitives-layer container that handles background color, border, and radius.
- `IntrinsicHeight` ensures the text column and graphic area share the same height.
- The CTA label is wrapped in `Flexible` so it truncates with ellipsis when space is tight.
- The placeholder graphic uses hardcoded 93x93 dimensions matching the Figma frame.

## Usage Examples

### Basic offer card

```dart
AuraLimitedOfferCard(
  title: 'Life Insurance',
  priceLabel: 'As low as',
  price: '\$8/month',
  originalPrice: '\$12',
  boostLabel: 'Boost',
  ctaLabel: 'Complete Registration',
  countdownDuration: Duration(hours: 7, minutes: 14, seconds: 4),
  countdownPrefix: 'Expires in',
  onPressed: () => navigateToRegistration(),
)
```

### Without boost badge or original price

```dart
AuraLimitedOfferCard(
  title: 'Dental Plan',
  price: '\$5/month',
  ctaLabel: 'Get Started',
  countdownDuration: Duration(hours: 2),
  onPressed: () => navigateToDental(),
)
```

### With custom graphic

```dart
AuraLimitedOfferCard(
  title: 'Vision Coverage',
  price: '\$3/month',
  ctaLabel: 'Enroll Now',
  countdownDuration: Duration(minutes: 30),
  countdownPrefix: 'Ends in',
  graphic: Image.asset('assets/vision_icon.png', width: 93, height: 93),
  onPressed: () => navigateToVision(),
)
```

### Handling countdown completion

```dart
AuraLimitedOfferCard(
  title: 'Life Insurance',
  price: '\$8/month',
  ctaLabel: 'Complete Registration',
  countdownDuration: Duration(hours: 1),
  onCountdownComplete: () => showExpiredDialog(),
  onPressed: () => navigateToRegistration(),
)
```

## Accessibility

- Outer card is wrapped in `Semantics(label: semanticLabel ?? title, container: true)`.
- CTA button has its own `Semantics(button: true, label: ctaLabel, excludeSemantics: true)`.
- Provide a custom `semanticLabel` when the title alone is not descriptive enough for screen readers.
- Price changes are communicated via both strikethrough decoration and the separate `priceLabel` text, avoiding reliance on color alone.
- The CTA button spans the full card width, providing a generous touch target.

## Do / Don't

| Do | Don't |
|----|-------|
| Use for time-limited promotional offers with a countdown | Use for evergreen product listings without urgency |
| Provide `countdownPrefix` for context ("Expires in", "Ends in") | Display a countdown with no explanation of what it means |
| Pass a `semanticLabel` when the title is generic | Omit accessibility context on promotional cards |
| Supply `onCountdownComplete` to handle timer expiry | Leave the card visible after the offer expires with no state change |
| Use `originalPrice` alongside `price` to show savings | Show `originalPrice` alone without the current `price` |
| Pass a sized widget to `graphic` that matches the card layout | Pass an unbounded widget to `graphic` that breaks the row layout |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraCard` | General-purpose content card without countdown urgency |
| `AuraBadge` | Standalone badge or tag (used internally for the boost label) |
| `AuraCountdownPill` | Standalone countdown display outside of a card context |
| `AuraButton` | Standard CTA button without an embedded timer |

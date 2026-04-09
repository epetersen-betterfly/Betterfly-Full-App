# Spacing Tokens

All spacing is accessed via `AuraSpacing.*`. The entire system is built on a **4 px design unit (DU)**.

```dart
import 'package:aura_ds/aura_ds.dart';
```

## Rules

1. **Never hardcode spacing.** No `EdgeInsets.all(16)` or `SizedBox(height: 8)`.
2. **Use semantic aliases** when they exist (e.g., `paddingCard` instead of `space20`).
3. **Border radius always uses `AuraSpacing.radius*` tokens**, never `BorderRadius.circular(12)`.
4. **Component heights use `AuraSpacing.height*` tokens**, never raw values.

## Base Scale

| Token | Value | Usage |
|-------|-------|-------|
| `space2` | 2 px | Micro gaps, toggle padding |
| `space4` | 4 px | Tight inline spacing |
| `space6` | 6 px | Icon-to-text gap |
| `space8` | 8 px | Compact element gaps |
| `space12` | 12 px | Small card/section padding |
| `space14` | 14 px | Compact sizing half-step |
| `space16` | 16 px | Standard content padding |
| `space20` | 20 px | Card padding |
| `space24` | 24 px | Section gaps, modal padding |
| `space28` | 28 px | Large section spacing |
| `space32` | 32 px | Major dividers |
| `space40` | 40 px | Modal margins, large gaps |
| `space44` | 44 px | Large modal spacing |
| `space48` | 48 px | Hero spacing |
| `space100` | 100 px | Maximum spacing / full pill |

## Border Radii

| Token | Value | Usage |
|-------|-------|-------|
| `radiusXs` | 6 px | Checkbox corners |
| `radiusSm` | 8 px | Tooltips, small chips |
| `radiusMd` | 12 px | Input fields, tags |
| `radiusBase` | 16 px | Glass cards |
| `radiusLg` | 20 px | Standard cards |
| `radiusXl` | 24 px | Featured cards |
| `radiusAlert` | 28 px | Alert banners |
| `radiusXxl` | 32 px | Large containers |
| `radiusModal` | 40 px | Modals, bottom sheets |
| `radiusModalLg` | 44 px | Large modals |
| `radiusFull` | 100 px | Buttons, pills, chips, badges |

## Component Heights

| Token | Value | Usage |
|-------|-------|-------|
| `heightSm` | 36 px | Small buttons, chips |
| `heightMd` | 48 px | Standard buttons, inputs |
| `heightLg` | 56 px | Large buttons, inputs |
| `heightBottomNav` | 83 px | Bottom navigation bar (includes safe area) |

## Icon Sizes

| Token | Value | Usage |
|-------|-------|-------|
| `iconXs` | 12 px | Small button icons |
| `iconSm` | 16 px | Inline icons, compact layouts |
| `iconSmMd` | 20 px | Search field icons, compact actions |
| `iconMd` | 24 px | Standard icons (default) |
| `iconLg` | 32 px | Featured/prominent icons |

## Image Container Sizes

| Token | Value | Usage |
|-------|-------|-------|
| `imageXs` | 32 px | Extra-small image containers |
| `imageSm` | 40 px | Small image containers |
| `imageMd` | 48 px | Medium image containers (default) |
| `imageLg` | 64 px | Large image containers |
| `imageXl` | 96 px | Extra-large image containers |

## Semantic Aliases

These map to base scale values but communicate intent:

| Token | Value | Usage |
|-------|-------|-------|
| `gapIconText` | 6 px | Gap between icon and label in buttons, links, menu items |
| `paddingCard` | 20 px | Standard card internal padding |
| `paddingModal` | 24 px | Modal/sheet internal padding |
| `dragHandleWidth` | 40 px | Bottom sheet drag handle width |
| `dragHandleHeight` | 4 px | Bottom sheet drag handle height |
| `strokeSpinner` | 2 px | Loading spinner stroke width |

## Border Widths

| Token | Value | Usage |
|-------|-------|-------|
| `borderWidth05` | 0.5 px | Hairline borders |
| `borderWidth075` | 0.75 px | Subtle inset borders |
| `borderWidth1` | 1.0 px | Standard borders |
| `borderWidthThin` | 0.5 px | Glass/frosted effects |
| `borderWidthDefault` | 1.0 px | Default border width |

## Common Patterns

### Card with standard padding and radius

```dart
AuraCard(
  // Uses paddingCard (20px) and radiusXl (24px) internally
  child: content,
)
```

### Custom container with tokens

```dart
Container(
  padding: EdgeInsets.all(AuraSpacing.space16),
  decoration: BoxDecoration(
    borderRadius: BorderRadius.circular(AuraSpacing.radiusMd),
  ),
  child: content,
)
```

### Vertical spacing between sections

```dart
Column(
  children: [
    sectionOne,
    SizedBox(height: AuraSpacing.space24),
    sectionTwo,
  ],
)
```

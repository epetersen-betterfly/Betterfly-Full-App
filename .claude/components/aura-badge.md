# AuraBadge

Small indicator for notification counts, status dots, currency rewards, and labels. Supports three variants (`filled`, `currency`, `dot`) and five colour themes (`primary`, `secondary`, `success`, `warning`, `error`).

**Do not use for:** interactive tags or filters (use `AuraTag`), standalone icon indicators (use `AuraIconButton`), or large status banners (use `AuraAlert`).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Enum: `AuraBadgeVariant`

| Value | Description | Use Case |
|-------|-------------|----------|
| `filled` | Strong colour background with text label | Notification counts, unread indicators, primary status |
| `currency` | Filled badge prefixed with BF coin image | Reward counts, point indicators, gamification badges |
| `dot` | Small 12 px status circle, no label | Online/offline indicators, availability dots |

### Enum: `AuraBadgeColor`

| Value | Fill Hex | Text Hex |
|-------|----------|----------|
| `primary` | #042914 (light) / #074421 (dark) | #FFFFFF |
| `secondary` | #E7DEBD | #042914 |
| `success` | #4FF798 | #042914 |
| `warning` | #FFBC59 | #042914 |
| `error` | #FC4848 | #042914 |

### Enum: `AuraBadgeSize`

| Value | Height | Font Style | Use Case |
|-------|--------|------------|----------|
| `medium` | 32 px | 13 px SemiBold (600) | Default for notification counts, status labels |
| `small` | 24 px | 12 px Medium (500) | Compact contexts, card boost indicators, inline tags |

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `label` | `String?` | `null` | No | Text inside the badge. Ignored for `dot` variant. |
| `variant` | `AuraBadgeVariant` | `.filled` | No | Visual variant (filled, currency, dot). |
| `color` | `AuraBadgeColor` | `.primary` | No | Colour theme. |
| `size` | `AuraBadgeSize` | `.medium` | No | Badge size. Ignored for `dot`. |
| `onDark` | `bool` | `false` | No | Set `true` on dark surfaces for correct fill and border. |
| `height` | `double?` | `null` | No | Explicit height override. Falls back to `size`. Ignored for `dot`. |
| `leading` | `Widget?` | `null` | No | Leading widget before label (e.g. an icon). Ignored for `dot`. |
| `semanticLabel` | `String?` | `null` | No | Screen reader label. Falls back to `label`, or `'Status indicator'` for `dot`. |

## Design Tokens (Internals)

### Fill Color Resolution (`_fillColor`)

| Condition | Token | Base Scale | Hex |
|-----------|-------|------------|-----|
| primary, light | `AuraColors.interactivePrimaryDefault` | green950 | #042914 |
| primary, dark | `AuraColors.green900` | green900 | #074421 |
| secondary | `AuraColors.surfaceSecondary` | sand200 | #E7DEBD |
| success | `AuraColors.statusSuccessEmphasis` | emerald400 | #4FF798 |
| warning | `AuraColors.statusWarningEmphasis` | amber400 | #FFBC59 |
| error | `AuraColors.statusErrorEmphasis` | red400 | #FC4848 |

### Text Color Resolution (`_textColor`)

| Condition | Token | Hex |
|-----------|-------|-----|
| primary (filled/currency) | `AuraColors.interactivePrimaryOnDefault` | #FFFFFF |
| secondary (filled/currency) | `AuraColors.textPrimary` | #042914 |
| success (filled/currency) | `AuraColors.statusSuccessText` | #042914 |
| warning (filled/currency) | `AuraColors.statusWarningText` | #042914 |
| error (filled/currency) | `AuraColors.statusErrorText` | #042914 |
| dot | `Colors.transparent` | n/a |

### Border Color Resolution

| Condition | Token | Hex |
|-----------|-------|-----|
| `onDark: false` | `AuraColors.green950Alpha8` | 8% opacity #042914 |
| `onDark: true` | `AuraColors.alphaWhite10` | 10% opacity white |

### Spacing Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `AuraSpacing.space12` | 12 px | Dot variant diameter |
| `AuraSpacing.space32` | 32 px | Medium badge height |
| `AuraSpacing.space24` | 24 px | Small badge height |
| `AuraSpacing.space8` | 8 px | Horizontal padding (left when no leading, always right) |
| `AuraSpacing.space4` | 4 px | Left padding with leading; gap after leading/currency icon |
| `AuraSpacing.space16` | 16 px | Currency coin image width and height |
| `AuraSpacing.radiusFull` | 100 px | Pill-shape border radius |
| `AuraSpacing.borderWidthDefault` | 1 px | Border stroke width |

### Typography Tokens

| Size | Token | Font | Weight | Size | Line Height | Letter Spacing |
|------|-------|------|--------|------|-------------|----------------|
| Medium | `AuraTextStyles.labelButtonSm` | Inter | 600 | 13 px | 120% | -0.13 px |
| Small | `AuraTextStyles.labelSm` | Inter | 500 | 12 px | 100% | -0.24 px |

## Widget Tree

```
[dot variant]
Semantics (label: semanticLabel ?? 'Status indicator')
 └─ Container (12x12, circle, _fillColor, border)

[filled / currency variant]
Semantics (label: semanticLabel ?? label, excludeSemantics: true)
 └─ Container (height: _resolvedHeight, pill shape, _fillColor, border)
     └─ Row (mainAxisSize: min)
         ├─ [if leading] IconTheme(_textColor) → leading
         ├─ [if leading] SizedBox(w: 4)
         ├─ [if currency] Image.asset(bfCurrency, 16x16)
         ├─ [if currency] SizedBox(w: 4)
         └─ Text(label, _textStyle + _textColor)
```

Key details:
- `Container` padding switches left side from 8 px to 4 px when `leading` is present.
- `Row` uses `MainAxisSize.min`, so the badge only takes the width it needs.
- The `dot` variant short-circuits the build method and returns a simple circle container.
- Both variants include a 1 px border using `green950Alpha8` (light) or `alphaWhite10` (dark).

## Usage Examples

### Notification count

```dart
AuraBadge(
  label: '3',
  color: AuraBadgeColor.error,
)
```

### Currency reward badge

```dart
AuraBadge(
  label: '500',
  variant: AuraBadgeVariant.currency,
)
```

### Status dot

```dart
AuraBadge(
  variant: AuraBadgeVariant.dot,
  color: AuraBadgeColor.success,
  semanticLabel: 'Online',
)
```

### Small badge with leading icon

```dart
AuraBadge(
  label: 'New',
  size: AuraBadgeSize.small,
  color: AuraBadgeColor.success,
  leading: Icon(AuraIcons.check, size: AuraSpacing.iconXs),
)
```

### On a dark surface

```dart
Container(
  color: AuraColors.surfaceInverse,
  padding: EdgeInsets.all(AuraSpacing.space16),
  child: AuraBadge(
    label: '12',
    onDark: true,
  ),
)
```

### Warning badge

```dart
AuraBadge(
  label: 'Pending',
  color: AuraBadgeColor.warning,
  size: AuraBadgeSize.small,
)
```

## Accessibility

- All variants are wrapped in `Semantics` with a label.
- Filled/currency variants use `excludeSemantics: true` and fall back to `label` when `semanticLabel` is null.
- Dot variant defaults to `'Status indicator'` when no `semanticLabel` is provided. Always supply a descriptive label (e.g. `'Online'`, `'New message'`).
- The dot variant is 12x12 px, well below the 48 px touch target minimum. This is acceptable because the badge is non-interactive.
- Colour themes pair fill with text that meets WCAG AA contrast (white on green950, green950 on sand/emerald/amber/red).

## Do / Don't

| Do | Don't |
|----|-------|
| Use `dot` for non-interactive status indicators | Use `dot` for tappable actions (use `AuraIconButton`) |
| Provide `semanticLabel` for dot badges (e.g. `'Online'`) | Leave dot badges without a semantic label |
| Use `currency` variant for BF point displays | Manually add a coin image to `leading` in a `filled` badge |
| Set `onDark: true` on dark surfaces | Rely on `onDark` for app-wide theme switching (use `AuraColorScheme`) |
| Keep label text short (1-4 characters for counts) | Put full sentences inside a badge |
| Use `AuraBadgeColor.error` for urgent notification counts | Use colour alone to communicate urgency (pair with label text) |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraTag` | Interactive or dismissible labels, filter chips |
| `AuraAlert` | Full-width status banners with titles and descriptions |
| `AuraButton` | Tappable actions, primary/secondary CTAs |
| `AuraIconButton` | Icon-only tappable indicators |
| `AuraListItem` | Rows that may embed a badge as a trailing element |

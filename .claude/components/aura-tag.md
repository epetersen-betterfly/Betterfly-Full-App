# AuraTag

A non-interactive label for categorisation and status display. Use for status indicators, metadata labels, categories, and badges. Tags are read-only, unlike chips which support selection and removal.

**Do not use for:** interactive selection (use `AuraChip`), tappable actions (use `AuraButton`), or inline text links (use `AuraLink`).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Enum: `AuraTagVariant`

| Value | Background | Use Case |
|-------|------------|----------|
| `neutral` | Neutral grey (light) / dark green (dark) | General-purpose labels, categories, metadata |
| `success` | Emerald green | Active status, completed items, verified labels |
| `warning` | Amber | Pending items, expiring labels, soft limits |
| `error` | Red | Failed items, blocked status, urgent labels |

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `label` | `String` | | Yes | The visible tag text |
| `variant` | `AuraTagVariant` | `.neutral` | No | Colour variant controlling background and text color |
| `icon` | `IconData?` | `null` | No | Leading icon before the label |
| `leadingWidget` | `Widget?` | `null` | No | Custom leading widget (image, illustration). Takes precedence over `icon`. |
| `onDark` | `bool` | `false` | No | Set `true` on dark surfaces for correct neutral fill and border |
| `semanticLabel` | `String?` | `null` | No | Screen reader label; falls back to `label` |

## Design Tokens (Internals)

### Background Color Resolution

The component resolves background via the private `_backgroundColor` getter:

| Condition | Token | Base Scale | Hex |
|-----------|-------|------------|-----|
| Neutral, light surface | `AuraColors.neutral300` | neutral300 | #DFDED8 |
| Neutral, dark surface | `AuraColors.green900` | green900 | #074421 |
| Success | `AuraColors.statusSuccessEmphasis` | emerald400 | #4FF798 |
| Warning | `AuraColors.statusWarningEmphasis` | amber400 | #FFBC59 |
| Error | `AuraColors.statusErrorEmphasis` | red400 | #FC4848 |

### Text and Icon Color Resolution

The component resolves foreground via the private `_textColor` getter:

| Condition | Token | Base Scale | Hex |
|-----------|-------|------------|-----|
| Neutral, light surface | `AuraColors.textPrimary` | green950 | #042914 |
| Neutral, dark surface | `AuraColors.interactivePrimaryOnDefault` | white | #FFFFFF |
| Success | `AuraColors.statusSuccessText` | green950 | #042914 |
| Warning | `AuraColors.statusWarningText` | green950 | #042914 |
| Error | `AuraColors.statusErrorText` | green950 | #042914 |

### Border Color Resolution

| Condition | Token | Hex |
|-----------|-------|-----|
| Light surface (`onDark: false`) | `AuraColors.green950Alpha8` | 8% green950 |
| Dark surface (`onDark: true`) | `AuraColors.alphaWhite20` | 20% white |

### Typography

| Token | Font | Weight | Size | Line Height | Letter Spacing |
|-------|------|--------|------|-------------|----------------|
| `AuraTextStyles.labelSm` | Inter | 500 (medium) | 12 px | 100% | -0.24 px |

The label style color is overridden by `_textColor` at render time.

### Spacing Tokens

| Token | Value | Usage in Component |
|-------|-------|--------------------|
| `AuraSpacing.space24` | 24 px | Fixed tag height |
| `AuraSpacing.space8` | 8 px | Horizontal padding (left and right) |
| `AuraSpacing.space4` | 4 px | Gap between icon/widget and label |
| `AuraSpacing.iconXs` | 12 px | Leading icon or widget size (width and height) |
| `AuraSpacing.radiusMd` | 12 px | Squircle border radius (`ContinuousRectangleBorder`) |
| `AuraSpacing.borderWidthDefault` | 1 px | Border stroke width |

## Widget Tree

```
Semantics (label: semanticLabel ?? label, excludeSemantics: true)
 └─ Container (height: space24, horizontal padding: space8)
     │  ShapeDecoration: ContinuousRectangleBorder(radiusMd) + BorderSide
     └─ Row (mainAxisSize: min)
         ├─ [if leadingWidget] Transform.translate(y: -1) → SizedBox(iconXs) → leadingWidget
         │   └─ SizedBox(space4)
         ├─ [elif icon] Transform.translate(y: -1) → Icon(iconXs, _textColor)
         │   └─ SizedBox(space4)
         └─ Text (label, labelSm.copyWith(color: _textColor))
```

Key details:
- `Row` uses `MainAxisSize.min`, so the tag only takes the width it needs.
- `ContinuousRectangleBorder` produces a squircle shape, visually distinct from pill-shaped chips.
- Leading icon/widget has a -1 px vertical offset for optical alignment with the text baseline.
- When both `leadingWidget` and `icon` are provided, `leadingWidget` takes precedence.

## Usage Examples

### Basic neutral tag

```dart
AuraTag(
  label: 'Category',
)
```

### Status variant tags

```dart
AuraTag(
  label: 'Active',
  variant: AuraTagVariant.success,
)

AuraTag(
  label: 'Pending',
  variant: AuraTagVariant.warning,
)

AuraTag(
  label: 'Failed',
  variant: AuraTagVariant.error,
)
```

### With a leading icon

```dart
AuraTag(
  label: 'Verified',
  variant: AuraTagVariant.success,
  icon: AuraIcons.check,
)
```

### With a custom leading widget (currency icon)

```dart
AuraTag(
  label: '+120',
  leadingWidget: Image.asset(
    AuraIllustrations.bfCurrency,
    width: 18,
    height: 18,
    fit: BoxFit.contain,
  ),
)
```

### On a dark surface

```dart
Container(
  color: AuraColors.surfaceInverse,
  padding: EdgeInsets.all(AuraSpacing.space16),
  child: AuraTag(
    label: 'Premium',
    onDark: true,
  ),
)
```

## Accessibility

- Wraps content in `Semantics(excludeSemantics: true)` with the label set to `semanticLabel ?? label`.
- Non-interactive, so no focus management or tap target sizing is required.
- Tag height is 24 px, which is acceptable since it is a read-only label (not a touch target).
- Colour variants rely on colour alone to convey status. Pair with an icon for critical statuses (e.g., a check icon for success, a warning icon for errors).
- Provide a descriptive `semanticLabel` when the visible label is ambiguous (e.g., a numeric value like "+120" should get `semanticLabel: '120 Betterfly coins earned'`).

## Do / Don't

| Do | Don't |
|----|-------|
| Use for read-only status labels and metadata | Use as a tappable element (use `AuraChip` or `AuraButton`) |
| Set `onDark: true` on dark backgrounds | Forget `onDark` on inverse surfaces (neutral variant will be invisible) |
| Pair status colours with icons for critical information | Rely on colour alone to communicate urgency |
| Use `leadingWidget` for image assets like currency icons | Pass oversized widgets to `leadingWidget` (constrained to 12x12) |
| Provide `semanticLabel` for ambiguous labels | Leave numeric-only labels without accessibility context |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraChip` | Interactive selection, toggleable labels, removable tags |
| `AuraButton` | Tappable actions, primary/secondary CTAs |
| `AuraLink` | Inline tappable text links |
| `AuraBadge` | Numeric counts or dot indicators on other elements |

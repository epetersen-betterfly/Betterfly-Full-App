# AuraText

A thin wrapper around Flutter's `Text` widget that applies Aura typography tokens by default. Use this primitive instead of raw `Text` to ensure consistent font styles across the application without manually specifying `AuraTextStyles` on every text widget.

**Layer:** Primitive

**Do not use for:** interactive text (use `AuraLink`), rich text with mixed styles (use Flutter `RichText` directly), or text inside buttons (handled internally by `AuraButton`).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `data` | `String` | | Yes | The text string to display (positional parameter) |
| `style` | `TextStyle?` | `AuraTextStyles.paragraphRegular` | No | Typography token to apply. Pass any `AuraTextStyles.*` token. |
| `color` | `Color?` | `null` | No | Color override merged into the effective style via `copyWith`. Convenience shorthand so callers do not need `style.copyWith(color: ...)`. |
| `maxLines` | `int?` | `null` | No | Maximum number of lines before the text is clipped |
| `overflow` | `TextOverflow?` | `null` | No | How visual overflow is handled when `maxLines` is exceeded |
| `textAlign` | `TextAlign?` | `null` | No | Horizontal alignment of the text within its container |
| `semanticLabel` | `String?` | `null` | No | Accessibility label read by screen readers. When provided, wraps the text in a `Semantics` widget. |

## Design Tokens (Internals)

### Typography Resolution

The component resolves the effective style in two steps:

1. If `style` is `null`, fall back to `AuraTextStyles.paragraphRegular`.
2. If `color` is non-null, call `copyWith(color: color)` on the effective style.

This means any `AuraTextStyles` token can be passed directly, and color can be overridden independently.

### Default Style: `AuraTextStyles.paragraphRegular`

| Property | Token | Value |
|----------|-------|-------|
| Font | Inter | Google Fonts |
| Weight | `fontWeightRegular` | 400 |
| Size | `fontSize16` | 16 px |
| Line Height | `lineHeight140` | 140% (22.4 px) |
| Letter Spacing | `letterSpacingNeg016` | -0.16 px |
| Color | `AuraColors.textSecondary` | #737168 |

### Common Style Tokens

These are the most frequently used tokens with `AuraText`. All are defined in `AuraTextStyles`.

| Token | Font | Weight | Size | Line Height | Default Color |
|-------|------|--------|------|-------------|---------------|
| `paragraphRegular` | Inter | 400 | 16 px | 140% | textSecondary |
| `paragraphSmall` | Inter | 400 | 14 px | 140% | textSecondary |
| `paragraphRegularSemiBold` | Inter | 600 | 16 px | 140% | textPrimary |
| `paragraphSmallSemiBold` | Inter | 600 | 14 px | 140% | textPrimary |
| `labelSm` | Inter | 500 | 12 px | 100% | textPrimary |
| `labelMd` | Inter | 500 | 14 px | 100% | textPrimary |
| `labelMdStrong` | Inter | 600 | 14 px | 120% | textPrimary |
| `labelLg` | Inter | 500 | 16 px | 130% | textPrimary |
| `labelLgStrong` | Inter | 600 | 16 px | 130% | textPrimary |
| `h1` | Inter | 600 | 28 px | 130% | textSecondary |
| `h2` | Inter | 600 | 20 px | 130% | textSecondary |
| `h3` | Inter | 600 | 16 px | 130% | textSecondary |
| `displayMd` | Alumni Sans | 800 | 48 px | 90% | textPrimary |
| `displayLg` | Alumni Sans | 800 | 68 px | 90% | textPrimary |

### Color Tokens (Common Overrides)

| Token | Hex | Use Case |
|-------|-----|----------|
| `AuraColors.textPrimary` | #042914 | Primary content, headings |
| `AuraColors.textSecondary` | #737168 | Body text, descriptions |
| `AuraColors.textTertiary` | varies | De-emphasized metadata |
| `AuraColors.textInverse` | white | Text on dark surfaces |
| `AuraColors.textLink` | #0A6933 | Link-colored text (prefer `AuraLink` for tappable links) |
| `AuraColors.feedbackError` | varies | Error messages |
| `AuraColors.feedbackSuccess` | varies | Success messages |

## Widget Tree

```
[if semanticLabel] Semantics (label: semanticLabel, excludeSemantics: true)
 └─ Text (data, style: effectiveStyle, maxLines, overflow, textAlign)
```

Key details:
- The widget tree is intentionally minimal. `AuraText` adds no extra containers, padding, or layout widgets.
- `Semantics` is only present when `semanticLabel` is provided. Otherwise the raw `Text` is returned directly.
- `excludeSemantics: true` prevents the default text content from being read alongside the custom label.

## Usage Examples

### Default paragraph text

```dart
AuraText('Welcome back')
```

### Heading

```dart
AuraText(
  'Account Settings',
  style: AuraTextStyles.h1,
)
```

### Label with color override

```dart
AuraText(
  'Error occurred',
  style: AuraTextStyles.labelMdStrong,
  color: AuraColors.feedbackError,
)
```

### Display text

```dart
AuraText(
  '2,450',
  style: AuraTextStyles.displayMd,
  color: AuraColors.textPrimary,
)
```

### Truncated text with ellipsis

```dart
AuraText(
  'This is a very long description that should be truncated after one line',
  maxLines: 1,
  overflow: TextOverflow.ellipsis,
)
```

### Right-aligned text

```dart
AuraText(
  'Total: \$42.00',
  style: AuraTextStyles.labelLgStrong,
  textAlign: TextAlign.right,
)
```

### Accessible text with semantic label

```dart
AuraText(
  '3 new',
  semanticLabel: 'You have 3 new messages',
  style: AuraTextStyles.labelSm,
  color: AuraColors.feedbackError,
)
```

### On a dark surface

```dart
AuraText(
  'Overlay caption',
  style: AuraTextStyles.paragraphSmall,
  color: AuraColors.textInverse,
)
```

## Accessibility

- When `semanticLabel` is provided, the widget wraps in `Semantics(label: semanticLabel, excludeSemantics: true)`.
- When `semanticLabel` is omitted, Flutter's default `Text` semantics expose the `data` string to assistive technology automatically.
- Provide `semanticLabel` when the visible text is abbreviated, numeric, or otherwise ambiguous (e.g., "3 new" should get `semanticLabel: 'You have 3 new messages'`).
- Not interactive, so touch target sizing and focus order do not apply.
- Color is supplementary; the text content itself conveys meaning.

## Do / Don't

| Do | Don't |
|----|-------|
| Use `AuraText` for all static text in the app | Use raw `Text()` with manual `AuraTextStyles` application |
| Pass an `AuraTextStyles.*` token to the `style` property | Construct custom `TextStyle` objects with hardcoded values |
| Use the `color` property for one-off color overrides | Call `style.copyWith(color: ...)` externally when `color` param suffices |
| Provide `semanticLabel` for abbreviated or numeric-only text | Omit accessibility context on ambiguous visible text |
| Use `maxLines` + `overflow` for constrained layouts | Wrap in `SizedBox` and hope the text fits |

## Related Primitives and Components

| Widget | When to Use Instead |
|--------|-------------------|
| `AuraLink` | Tappable inline text (links) |
| `AuraButton` | Text as a call-to-action button |
| `AuraTag` | Non-interactive labels or status badges |
| `AuraIcon` | Standalone icons without text |
| Flutter `RichText` | Mixed styles within a single text block |

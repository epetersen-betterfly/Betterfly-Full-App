# Typography Tokens

All text styles are accessed via `AuraTextStyles.*`. Two font families are used: **Alumni Sans** for display text and **Inter** for everything else.

```dart
import 'package:aura_ds/aura_ds.dart';
```

## Rules

1. **Never hardcode font properties.** No `TextStyle(fontSize: 16)` or `fontWeight: FontWeight.w600`.
2. **Use the pre-built style tokens.** They include font, weight, size, line height, letter spacing, and default color.
3. **Override only color when needed.** Use `.copyWith(color: AuraColors.textInverse)` to change color while keeping all other properties.
4. **Use `AuraText` primitive** when possible, as it enforces token usage automatically.

## Display Styles

Large, bold text for hero sections and feature numbers. Uses **Alumni Sans ExtraBold (800)**.

| Token | Size | Line Height | Letter Spacing | Default Color |
|-------|------|-------------|----------------|---------------|
| `displayHero` | 112 px | 90% | 0 px | textPrimary |
| `displayXl` | 88 px | 90% | 0 px | textPrimary |
| `displayLg` | 68 px | 90% | 0 px | textPrimary |
| `displayMd` | 48 px | 90% | 0 px | textPrimary |
| `displaySm` | 36 px | 90% | 0 px | textPrimary |

## Number Display Styles

For large numerical values (stats, counters, scores). Uses **Alumni Sans ExtraBold (800)**.

| Token | Size | Line Height | Letter Spacing | Default Color |
|-------|------|-------------|----------------|---------------|
| `numberDisplay` | 88 px | 90% | -0.50 px | textPrimary |
| `numberDisplaySm` | 56 px | 90% | -0.50 px | textPrimary |

## Heading Styles

Section and content headings. Uses **Inter SemiBold (600)**.

| Token | Size | Line Height | Letter Spacing | Default Color |
|-------|------|-------------|----------------|---------------|
| `h1` | 28 px | 130% | -0.28 px | textSecondary |
| `h2` | 20 px | 130% | -0.20 px | textSecondary |
| `h3` | 16 px | 130% | -0.16 px | textSecondary |

## Paragraph Styles

Body text for reading. Uses **Inter**.

| Token | Weight | Size | Line Height | Letter Spacing | Default Color |
|-------|--------|------|-------------|----------------|---------------|
| `paragraphRegular` | Regular (400) | 16 px | 140% | -0.16 px | textSecondary |
| `paragraphSmall` | Regular (400) | 14 px | 140% | -0.14 px | textSecondary |
| `paragraphRegularSemiBold` | SemiBold (600) | 16 px | 140% | -0.16 px | textPrimary |
| `paragraphSmallSemiBold` | SemiBold (600) | 14 px | 140% | -0.14 px | textPrimary |

## Link Styles

Inline link text. Uses **Inter Regular (400)** with underline decoration.

| Token | Size | Line Height | Letter Spacing | Default Color | Decoration |
|-------|------|-------------|----------------|---------------|------------|
| `linkRegular` | 16 px | 140% | -0.16 px | textLink | underline |
| `linkSmall` | 14 px | 140% | -0.14 px | textLink | underline |

Note: `AuraLink` component overrides underline to `none` at render time.

## Label Styles

UI labels for buttons, navigation, form fields. Uses **Inter**.

| Token | Weight | Size | Line Height | Letter Spacing | Default Color |
|-------|--------|------|-------------|----------------|---------------|
| `labelSm` | Medium (500) | 12 px | 100% | -0.24 px | textPrimary |
| `labelSmLight` | Regular (400) | 12 px | 100% | -0.24 px | textSecondary |
| `labelMd` | Medium (500) | 14 px | 100% | -0.14 px | textPrimary |
| `labelMdStrong` | SemiBold (600) | 14 px | 120% | -0.154 px | textPrimary |
| `labelLg` | Medium (500) | 16 px | 130% | -0.176 px | textPrimary |
| `labelLgStrong` | SemiBold (600) | 16 px | 130% | -0.16 px | textPrimary |
| `labelButtonSm` | SemiBold (600) | 13 px | 120% | -0.13 px | textPrimary |
| `labelNavItem` | Medium (500) | 10 px | 140% | 0 px | textInverse |

## Choosing the Right Style

| Context | Token |
|---------|-------|
| Page title / hero | `displayMd` or `displayLg` |
| Large number/stat | `numberDisplay` or `numberDisplaySm` |
| Section heading | `h1`, `h2`, or `h3` |
| Body text (standard) | `paragraphRegular` |
| Body text (compact) | `paragraphSmall` |
| Emphasized body text | `paragraphRegularSemiBold` |
| Inline link | `linkRegular` or `linkSmall` |
| Button label | `labelButtonSm` |
| Form field label | `labelMd` or `labelMdStrong` |
| Badge/tag text | `labelSm` |
| Caption/helper text | `labelSmLight` |
| Nav bar item | `labelNavItem` |

## Common Patterns

### Text with custom color

```dart
Text(
  'Welcome back',
  style: AuraTextStyles.h1.copyWith(color: AuraColors.textPrimary),
)
```

### Using AuraText primitive

```dart
AuraText(
  'Section Title',
  style: AuraTextStyles.h2,
)
```

### Colored helper with convenience method

```dart
Text(
  'Learn more about tokens',
  style: AuraTextStyles.linkRegularWith(color: AuraColors.textLink),
)
```

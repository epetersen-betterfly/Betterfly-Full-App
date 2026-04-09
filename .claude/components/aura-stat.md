# AuraStat

A metric display widget showing a large numeric value with a descriptive label and optional trend indicator. Use for dashboard cards, key metrics, data summaries, and sidebar statistics.

**Do not use for:** interactive controls (use `AuraButton`), textual paragraphs (use `Text` with `AuraTextStyles`), or status indicators without a numeric value (use `AuraTag` or `AuraBadge`).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Enum: `AuraStatVariant`

| Value | Description | Use Case |
|-------|-------------|----------|
| `standard` | Full spacing, larger value text (`h2`) | Dashboard cards, key metrics, featured numbers |
| `compact` | Reduced spacing, smaller value text (`h3`) | Inline stats, dense data grids, sidebar metrics |

### Enum: `AuraStatTrend`

| Value | Icon | Color | Description |
|-------|------|-------|-------------|
| `up` | `Icons.arrow_upward` | Success green | Upward / positive trend |
| `down` | `Icons.arrow_downward` | Error red | Downward / negative trend |
| `neutral` | `Icons.remove` | Label color | No change |

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `value` | `String` | | Yes | The primary numeric value displayed prominently |
| `label` | `String` | | Yes | Descriptive label rendered below the value |
| `variant` | `AuraStatVariant` | `.standard` | No | Controls layout density and value text size |
| `trend` | `AuraStatTrend?` | `null` | No | Optional trend direction arrow beside the value |
| `trendLabel` | `String?` | `null` | No | Optional trend text (e.g. '+12%', '-3.5%') |
| `onDark` | `bool` | `false` | No | Set `true` on dark surfaces for inverse text colors |
| `semanticLabel` | `String?` | `null` | No | Screen reader label; falls back to `'$value $label'` |

## Design Tokens (Internals)

### Color Resolution

Colors are resolved via private getters based on `onDark` and `trend`:

**Value text color (`_valueColor`)**

| Condition | Token | Base Scale | Hex |
|-----------|-------|------------|-----|
| Light surface | `AuraColors.textPrimary` | green950 | #042914 |
| Dark surface | `AuraColors.textInverse` | white | #FFFFFF |

**Label text color (`_labelColor`)**

| Condition | Token | Base Scale | Hex |
|-----------|-------|------------|-----|
| Light surface | `AuraColors.textSecondary` | neutral700 | #737168 |
| Dark surface | `AuraColors.textInverseSubtle` | alphaWhite60 | 60% white |

**Trend color (`_trendColor`)**

| Trend | Token | Hex |
|-------|-------|-----|
| `up` | `AuraColors.statusSuccessStrong` | #079F49 |
| `down` | `AuraColors.statusErrorDefault` | #FB1010 |
| `neutral` or `null` | Same as `_labelColor` | (see above) |

The trend color applies to both the trend icon and the trend label text.

### Typography Resolution

| Element | Token | Font | Weight | Size | Line Height | Letter Spacing |
|---------|-------|------|--------|------|-------------|----------------|
| Value (standard) | `AuraTextStyles.h2` | Inter | 600 | 20 px | 130% | -0.20 px |
| Value (compact) | `AuraTextStyles.h3` | Inter | 600 | 16 px | 130% | -0.16 px |
| Trend label | `AuraTextStyles.labelSm` | Inter | 500 | 12 px | 100% | -0.24 px |
| Label | `AuraTextStyles.paragraphSmall` | Inter | 400 | 14 px | 140% | -0.14 px |

Color is overridden at render time via `copyWith(color: ...)` on each style.

### Spacing Tokens

| Token | Value | Usage in Component |
|-------|-------|--------------------|
| `AuraSpacing.space8` | 8 px | Gap between value row and label (standard); gap between value and trend icon |
| `AuraSpacing.space4` | 4 px | Gap between value row and label (compact); gap between trend icon and trend label |
| `AuraSpacing.iconXs` | 12 px | Trend icon size |

## Widget Tree

```
Semantics (label: semanticLabel ?? '$value $label', excludeSemantics: true)
 └─ Column (crossAxis: start, mainAxisSize: min)
     ├─ Row (mainAxisSize: min, crossAxis: baseline, textBaseline: alphabetic)
     │   ├─ Text (value, _valueStyle + _valueColor)
     │   ├─ [if trend] SizedBox(width: space8)
     │   ├─ [if trend] Icon (_trendIcon, size: iconXs, color: _trendColor)
     │   ├─ [if trendLabel] SizedBox(width: space4)
     │   └─ [if trendLabel] Text (trendLabel, labelSm + _trendColor)
     ├─ SizedBox(height: _spacing)
     └─ Text (label, paragraphSmall + _labelColor)
```

Key details:
- `Column` uses `MainAxisSize.min`, so the widget only takes the height it needs.
- The value `Row` aligns children on an alphabetic baseline, keeping the value text and trend icon visually aligned.
- The component is non-interactive (no tap handler, no focus management).

## Usage Examples

### Basic stat

```dart
AuraStat(
  value: '1,234',
  label: 'Active Users',
)
```

### With trend indicator

```dart
AuraStat(
  value: '87%',
  label: 'Completion Rate',
  trend: AuraStatTrend.up,
  trendLabel: '+12%',
)
```

### Compact variant (sidebar or dense grid)

```dart
AuraStat(
  value: '42',
  label: 'Tasks Remaining',
  variant: AuraStatVariant.compact,
)
```

### Downward trend

```dart
AuraStat(
  value: '3.2%',
  label: 'Churn Rate',
  trend: AuraStatTrend.down,
  trendLabel: '-0.5%',
)
```

### On a dark surface

```dart
Container(
  color: AuraColors.surfaceInverse,
  padding: EdgeInsets.all(AuraSpacing.space16),
  child: AuraStat(
    value: '99.9%',
    label: 'Uptime',
    onDark: true,
    trend: AuraStatTrend.up,
    trendLabel: '+0.1%',
  ),
)
```

### Neutral trend

```dart
AuraStat(
  value: '500',
  label: 'Weekly Sessions',
  trend: AuraStatTrend.neutral,
  trendLabel: '0%',
)
```

## Accessibility

- Wraps content in `Semantics(excludeSemantics: true)` with a combined label.
- `semanticLabel` falls back to `'$value $label'` (e.g. "1,234 Active Users"). Provide a custom label when the default reading is unclear (e.g., `semanticLabel: '1,234 active users, up 12 percent'`).
- Non-interactive: no focus management or touch target requirements.
- Trend direction is conveyed by icon shape (arrow up, arrow down, minus) in addition to color, satisfying WCAG color-independence requirements.

## Do / Don't

| Do | Don't |
|----|-------|
| Use for prominent numeric metrics on dashboards | Use for long text content (use paragraphs) |
| Set `onDark: true` when placed on dark surfaces | Rely on `onDark` for full theme switching (use `AuraColorScheme`) |
| Provide `semanticLabel` when value + label reading is ambiguous | Omit trend context from the semantic label |
| Use `compact` variant in dense layouts | Force `standard` into tight spaces where it will clip |
| Pair trend icon with `trendLabel` for full context | Show a trend icon without any textual indication of magnitude |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraTag` | Non-interactive labels or status badges without a numeric focus |
| `AuraBadge` | Small count indicators attached to other elements |
| `AuraProgressBar` | When showing progress toward a goal rather than a standalone metric |
| `AuraListItem` | Metric rows within scrollable lists |

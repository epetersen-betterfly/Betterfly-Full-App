# AuraStreakTracker

A horizontal row of day indicators that visualise a weekly streak. Each day is rendered as a 28 px circle with a short label beneath it, styled according to its `AuraStreakDayState`. Designed to sit inside a section with 16 px horizontal padding to align with `AuraSectionHeader`.

**Do not use for:** single-day status badges (use `AuraTag`), progress bars (use `AuraProgressBar`), or interactive day pickers.

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Enum: `AuraStreakDayState`

| Value | Visual | Use Case |
|-------|--------|----------|
| `completed` | Dark green circle with lime checkmark | Day finished successfully |
| `missed` | Neutral circle with soft X | Day was skipped or failed |
| `active` | Subtle fill, green border, center dot | Today / in-progress day |
| `upcoming` | Light neutral fill, no icon | Future day not yet reached |

### AuraStreakTracker Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `days` | `List<AuraStreakDay>` | | Yes | The days to display in the streak row |
| `semanticLabel` | `String?` | `null` | No | Screen reader label; falls back to `'Streak tracker'` |

### AuraStreakDay Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `label` | `String` | | Yes | Short day label (e.g. "Mo", "Tu") |
| `state` | `AuraStreakDayState` | | Yes | The visual state of this day |

## Design Tokens (Internals)

### Color Resolution by State

Each state resolves its own fill, border, and icon colors:

| State | Fill Token | Hex | Border Token | Hex | Icon/Content |
|-------|-----------|-----|-------------|-----|-------------|
| Completed | `AuraColors.textPrimary` | #042914 | `AuraColors.alphaWhite8` | 8% white | `AuraColors.lime500` (#E8FB10) check icon |
| Missed | `AuraColors.borderDefault` | #D4D2CB | `AuraColors.green950Alpha8` | 8% green950 | `AuraColors.textSecondary` (#737168) close icon |
| Active | `AuraColors.surfaceSecondary` | #E7DEBD | `AuraColors.green950Alpha50` | 50% green950 | `AuraColors.textPrimary` (#042914) center dot |
| Upcoming | `AuraColors.alphaBlack5` | 5% black | `AuraColors.green950Alpha8` | 8% green950 | None |

Day labels always use `AuraColors.textPrimary` (#042914).

### Typography

| Token | Font | Weight | Size | Line Height | Letter Spacing |
|-------|------|--------|------|-------------|----------------|
| `AuraTextStyles.labelMdStrong` | Inter | 600 (SemiBold) | 14 px | 120% | -0.154 px |

Applied to all day labels via `.copyWith(color: AuraColors.textPrimary)`.

### Spacing Tokens

| Token | Value | Usage in Component |
|-------|-------|--------------------|
| `AuraSpacing.space28` | 28 px | Indicator circle width and height (all states) |
| `AuraSpacing.space8` | 8 px | Gap between circle and label; active center dot size |
| `AuraSpacing.borderWidthThin` | 0.5 px | Circle border width (all states) |
| `AuraSpacing.iconXs` | 12 px | Check and close icon size |

## Widget Tree

```
Semantics (container: true, label: semanticLabel ?? 'Streak tracker')
 └─ Row (mainAxisAlignment: spaceBetween)
     ├─ _DayIndicator
     │   └─ Column (mainAxisSize: min)
     │       ├─ Container (28x28, circle, state-specific decoration)
     │       │   └─ [completed] Icon(check, iconXs, lime500)
     │       │   └─ [missed] Icon(close, iconXs, textSecondary)
     │       │   └─ [active] Center → Container(8x8, circle, textPrimary)
     │       │   └─ [upcoming] (empty)
     │       ├─ SizedBox(height: space8)
     │       └─ Text(label, labelMdStrong + textPrimary)
     ├─ _DayIndicator ...
     └─ ...
```

Key details:
- `Row` uses `MainAxisAlignment.spaceBetween`, so indicators distribute evenly across available width.
- Each `_DayIndicator` is a private `StatelessWidget` with a `Column(mainAxisSize: min)`.
- The component is non-interactive. There are no tap handlers or focus nodes.
- Circle decorations use `BoxShape.circle` with `Border.all` (or `Border.fromBorderSide` for completed state).

## Usage Examples

### Full week with mixed states

```dart
AuraStreakTracker(
  days: [
    AuraStreakDay(label: 'Mo', state: AuraStreakDayState.completed),
    AuraStreakDay(label: 'Tu', state: AuraStreakDayState.completed),
    AuraStreakDay(label: 'We', state: AuraStreakDayState.missed),
    AuraStreakDay(label: 'Th', state: AuraStreakDayState.completed),
    AuraStreakDay(label: 'Fr', state: AuraStreakDayState.active),
    AuraStreakDay(label: 'Sa', state: AuraStreakDayState.upcoming),
    AuraStreakDay(label: 'Su', state: AuraStreakDayState.upcoming),
  ],
)
```

### Inside a padded section

```dart
Padding(
  padding: EdgeInsets.symmetric(horizontal: AuraSpacing.space16),
  child: AuraStreakTracker(
    days: weekDays,
    semanticLabel: 'Weekly exercise streak',
  ),
)
```

### All days completed

```dart
AuraStreakTracker(
  days: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']
      .map((d) => AuraStreakDay(
            label: d,
            state: AuraStreakDayState.completed,
          ))
      .toList(),
)
```

## Accessibility

- Wraps the entire row in `Semantics(container: true, label: ...)`.
- `semanticLabel` falls back to `'Streak tracker'`. Provide a custom label to add context (e.g., `'Weekly meditation streak'`).
- Not interactive, so no focus management or touch targets are required.
- Color independence: each state pairs its color with a distinct visual shape (checkmark, X, center dot, empty circle), so meaning is never conveyed by color alone.

## Do / Don't

| Do | Don't |
|----|-------|
| Wrap in 16 px horizontal padding to align with `AuraSectionHeader` | Place directly at screen edge without padding |
| Use 7 days for a standard weekly streak | Pass an empty list or more than 7 days without design review |
| Provide a descriptive `semanticLabel` for screen readers | Rely on the generic fallback label when context is ambiguous |
| Use `AuraStreakDayState.active` for the current day only | Mark multiple days as `active` simultaneously |
| Let `spaceBetween` handle horizontal distribution | Add manual spacing or `SizedBox` between indicators |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraTag` | Single-day status badge or label |
| `AuraProgressBar` | Continuous progress visualization |
| `AuraSectionHeader` | Pair above the tracker for section labeling |
| `AuraMetricTile` | Numeric stat display (streak count) |

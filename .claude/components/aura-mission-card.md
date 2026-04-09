# AuraMissionCard

Compact card displaying a single mission in a horizontal carousel. Supports three visual states: active (progress ring with betterfly count), inactive (decorative concentric-circle graphic), and completed (green checkmark with earned count). Use inside scrollable mission lists or dashboard carousels.

**Do not use for:** generic content cards (use `AuraCard`), progress indicators outside a mission context (use `AuraProgressRing`), or standalone metric displays.

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Enum: `AuraMissionCardState`

| Value | Description |
|-------|-------------|
| `active` | White card with progress ring and betterfly count |
| `inactive` | Semi-transparent card with decorative concentric circles |
| `completed` | White card with green checkmark circle and earned betterfly count |

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `state` | `AuraMissionCardState` | | Yes | The visual state of the card (active, inactive, or completed) |
| `title` | `String` | | Yes | Mission title displayed at the bottom of the card |
| `subtitle` | `String` | | Yes | Subtitle below the title (e.g. "33 of 40 minutes"). Replaced with "Completed" when state is completed |
| `icon` | `IconData` | | Yes | Icon for the mission type, shown inside the progress ring (active) or decorative graphic (inactive) |
| `progress` | `double` | `0.0` | No | Progress value from 0.0 to 1.0. Rendered as a ring in active state, ignored otherwise |
| `betterflies` | `int` | `0` | No | Betterfly count displayed in active and completed states |
| `categoryColor` | `Color` | `AuraColors.indigo300` | No | Fill color for the inactive decorative graphic rings. Ignored when active or completed |
| `onTap` | `VoidCallback?` | `null` | No | Called when the card is tapped. Pass `null` for non-interactive cards |
| `semanticLabel` | `String?` | `null` | No | Accessibility label. Falls back to `title` if not provided |

## Design Tokens (Internals)

### Color Resolution

| Condition | Token | Base Scale | Hex |
|-----------|-------|------------|-----|
| Title, subtitle, inactive icon | `AuraColors.textPrimary` | green950 | #042914 |
| Active progress ring icon | `AuraColors.iconPrimary` | green950 | #042914 |
| Inactive card background | `AuraColors.alphaWhite50` | 50% white | #80FFFFFF |
| Default category color | `AuraColors.indigo300` | indigo300 | #8B89EE |
| Completed gradient start, completed subtitle | `AuraColors.green950` | green950 | #042914 |
| Completed gradient end | `AuraColors.green800` | green800 | #0A6933 |
| Completed checkmark icon | `AuraColors.lime500` | lime500 | #E8FB10 |

### Typography Resolution

| Token | Font | Weight | Size | Line Height | Letter Spacing | Usage |
|-------|------|--------|------|-------------|----------------|-------|
| `AuraTextStyles.h2` | Inter | 600 | 20 px | 130% | -0.2 px | Betterfly count |
| `AuraTextStyles.h3` | Inter | 600 | 16 px | 130% | -0.16 px | Title text |
| `AuraTextStyles.labelSmLight` | Inter | 400 | 12 px | 100% | -0.24 px | Subtitle text |

Note: all text styles apply `AuraColors.textPrimary` at render time, overriding the default `textSecondary` color from the token definitions. In completed state, the subtitle uses `AuraColors.green950` directly.

### Spacing Tokens

| Token | Value | Usage in Component |
|-------|-------|--------------------|
| `AuraSpacing.space2` | 2 px | Gap below the betterfly currency image |
| `AuraSpacing.space8` | 8 px | Gap between title and subtitle |
| `AuraSpacing.space16` | 16 px | Card content padding (all sides) |
| `AuraSpacing.space20` | 20 px | Betterfly currency image width and height |
| `AuraSpacing.iconMd` | 24 px | Mission icon size (progress ring and decorative graphic) |
| `AuraSpacing.radiusXl` | 24 px | Inactive card border radius and clip radius |
| `AuraSpacing.radiusLg` | 20 px | InkWell tap highlight border radius |
| `AuraSpacing.borderWidthThin` | 0.5 px | Inactive card transparent border width |

## Widget Tree

```
Semantics (label: semanticLabel ?? title, container: true)
 ├─ [if active/completed] AuraCard (padding: space16)
 │    └─ Column (spaceBetween)
 │         ├─ Row (spaceBetween)
 │         │    ├─ Column
 │         │    │    ├─ Image.asset (bfCurrency, 20x20)
 │         │    │    ├─ SizedBox(space2)
 │         │    │    └─ AuraText (betterflies, h2, textPrimary)
 │         │    └─ [if completed] Container (58x58, gradient circle, check icon)
 │         │        [if active] AuraProgressRing (value: progress, child: Icon)
 │         └─ Column
 │              ├─ AuraText (title, h3, textPrimary)
 │              ├─ SizedBox(space8)
 │              └─ AuraText (subtitle or "Completed", labelSmLight)
 │
 └─ [if inactive] ClipRRect (radiusXl)
      └─ AuraBox (alphaWhite50, radiusXl, transparent border)
           └─ Stack
                ├─ Positioned (top-right offset) → AuraMissionCardGraphic
                └─ Padding (space16) → Column (same as above, minus top row)
```

Key details:
- Active and completed states use `AuraCard` as the container. Inactive uses `AuraBox` with a `Stack` to layer the decorative graphic behind content.
- The decorative graphic is positioned so its core circle (58 px) sits at the card's top-right corner, with outer rings extending beyond and clipped.
- When `onTap` is non-null, the entire card is wrapped in `Material(transparency)` and `InkWell` with `radiusLg` for the tap ripple.

## Usage Examples

### Active mission

```dart
AuraMissionCard(
  state: AuraMissionCardState.active,
  title: 'Move your body',
  subtitle: '33 of 40 minutes',
  icon: Icons.directions_run,
  progress: 0.82,
  betterflies: 66,
  onTap: () => openMissionDetail(),
)
```

### Inactive mission

```dart
AuraMissionCard(
  state: AuraMissionCardState.inactive,
  title: 'Sleep well',
  subtitle: 'Connect to start',
  icon: Icons.nightlight_round,
  categoryColor: AuraColors.periwinkle300,
  onTap: () => promptConnection(),
)
```

### Completed mission

```dart
AuraMissionCard(
  state: AuraMissionCardState.completed,
  title: 'Mindful minutes',
  subtitle: '10 of 10 minutes',
  icon: Icons.self_improvement,
  betterflies: 50,
)
```

### In a horizontal carousel

```dart
SizedBox(
  height: 200,
  child: ListView(
    scrollDirection: Axis.horizontal,
    padding: EdgeInsets.symmetric(horizontal: AuraSpacing.space16),
    children: [
      SizedBox(
        width: 160,
        child: AuraMissionCard(
          state: AuraMissionCardState.active,
          title: 'Move your body',
          subtitle: '33 of 40 minutes',
          icon: Icons.directions_run,
          progress: 0.82,
          betterflies: 66,
        ),
      ),
      SizedBox(width: AuraSpacing.space8),
      SizedBox(
        width: 160,
        child: AuraMissionCard(
          state: AuraMissionCardState.inactive,
          title: 'Sleep well',
          subtitle: 'Connect to start',
          icon: Icons.nightlight_round,
        ),
      ),
    ],
  ),
)
```

## Accessibility

- Wraps content in `Semantics(label:, container: true)`.
- `semanticLabel` falls back to `title`. Provide a custom label when the title alone is ambiguous (e.g. `semanticLabel: 'Move your body mission, 82% complete, 66 betterflies earned'`).
- Card-sized touch target is well above the 48 px minimum.
- Category color in inactive state is purely decorative; meaning is conveyed through title and subtitle text.
- Progress information is visual only. Include numeric progress in `semanticLabel` for screen readers.

## Do / Don't

| Do | Don't |
|----|-------|
| Use inside a horizontally scrollable carousel | Use as a standalone full-width card (use `AuraCard` instead) |
| Provide `semanticLabel` with progress details for screen readers | Rely on the progress ring alone to convey completion |
| Pass `categoryColor` from mission data for inactive cards | Hardcode category colors in the calling widget |
| Set `onTap` for navigation into mission detail | Wrap in `GestureDetector` (use the built-in `onTap` property) |
| Use `AuraMissionCardState.completed` for finished missions | Manually set `progress: 1.0` to indicate completion |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraCard` | Generic content cards without mission-specific layout |
| `AuraProgressRing` | Standalone circular progress indicator outside a card context |
| `AuraBox` | Low-level container primitive (used internally by inactive state) |
| `AuraMissionCardGraphic` | Exposed as a public helper; renders the concentric-circle decoration independently |

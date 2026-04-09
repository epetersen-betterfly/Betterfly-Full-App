# AuraSectionHeader

A grouped list section title with an optional description and trailing widget. Designed for use above grouped content in list views and forms.

**Do not use for:** page-level headings (use `AuraAppBar`), inline text links (use `AuraLink`), or standalone action buttons (use `AuraButton`).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Enum: `AuraSectionHeaderSize`

| Value | Text Style | Use Case |
|-------|------------|----------|
| `large` | `AuraTextStyles.h2` (20 px semibold) | Primary section titles, top-level groupings |
| `small` | `AuraTextStyles.h3` (16 px semibold) | Subsection titles, secondary groupings |

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `title` | `String` | | Yes | The section title text |
| `description` | `String?` | `null` | No | Description line displayed below the title |
| `trailing` | `Widget?` | `null` | No | Widget on the far right of the header row (chevron, "See All" link, badge, etc.) |
| `onTap` | `VoidCallback?` | `null` | No | Tap handler. When non-null the entire header row becomes tappable with press feedback. |
| `size` | `AuraSectionHeaderSize` | `.large` | No | Controls title text style |
| `onDark` | `bool` | `false` | No | Set `true` on dark surfaces to switch to inverse text/icon colors |
| `semanticLabel` | `String?` | `null` | No | Screen reader label; falls back to `title` |
| `showChevron` | `bool` | `false` | No | **Deprecated.** Use `trailing` with an `Icon` widget instead. |
| `action` | `Widget?` | `null` | No | **Deprecated.** Use `trailing` instead. |

## Design Tokens (Internals)

### Color Resolution

Colors are resolved based on the `onDark` flag:

| Element | Light Surface Token | Hex | Dark Surface Token | Hex |
|---------|-------------------|-----|-------------------|-----|
| Title text | `AuraColors.textSecondary` | #737168 | `AuraColors.textInverse` | #FFFFFF |
| Description text | `AuraColors.textSecondary` | #737168 | `AuraColors.textInverseSubtle` | 60% white |
| Trailing icon (deprecated chevron) | `AuraColors.iconSecondary` | #737168 | `AuraColors.iconInverse` | #FFFFFF |

### Typography Resolution

| Size | Token | Font | Weight | Size | Line Height | Letter Spacing |
|------|-------|------|--------|------|-------------|----------------|
| Large | `AuraTextStyles.h2` | Inter | 600 | 20 px | 130% | -0.2 px |
| Small | `AuraTextStyles.h3` | Inter | 600 | 16 px | 130% | -0.16 px |
| Description | `AuraTextStyles.paragraphSmall` | Inter | 400 | 14 px | 140% | -0.14 px |

The component applies `copyWith(color: ...)` to override the default text color with the resolved token above.

### Spacing Tokens

| Token | Value | Usage in Component |
|-------|-------|--------------------|
| `AuraSpacing.space16` | 16 px | Horizontal padding around content |
| `AuraSpacing.space28` | 28 px | Minimum height constraint on title row |
| `AuraSpacing.space8` | 8 px | Gap between title and trailing widget |
| `AuraSpacing.space4` | 4 px | Gap between title row and description |
| `AuraSpacing.iconSm` | 16 px | Deprecated chevron icon size |

### Motion & Opacity

| Token | Value | Usage |
|-------|-------|-------|
| `AuraOpacity.pressedFeedback` | 0.65 | Opacity when pressed (tappable headers only) |
| `AuraMotion.durationFast` | 100 ms | `AnimatedOpacity` duration for press feedback |

## Widget Tree

```
Semantics (header: true, button: onTap != null, label: semanticLabel ?? title)
 └─ [if onTap] GestureDetector (onTap, opaque hit test)
     └─ [if onTap] AnimatedOpacity (pressedFeedback / 1.0, durationFast)
         └─ Padding (horizontal: space16)
             └─ Column (crossAxis: start, mainSize: min)
                 ├─ ConstrainedBox (minHeight: space28)
                 │   └─ Row
                 │       ├─ Expanded → Text (title, _titleStyle)
                 │       ├─ [if trailing] SizedBox (width: space8)
                 │       └─ [if trailing] trailing widget
                 ├─ [if description] SizedBox (height: space4)
                 └─ [if description] Text (description, paragraphSmall)
```

Key details:
- `GestureDetector` wraps the content only when `onTap` is non-null.
- Press feedback uses `AnimatedOpacity` that dims to `AuraOpacity.pressedFeedback` on tap-down and restores on tap-up/cancel.
- The trailing widget priority is: `trailing` > `showChevron` > `action` (deprecated fallbacks).
- Title is inside `Expanded` so it fills available width; the trailing widget sits at the end of the row.

## Usage Examples

### Basic section header

```dart
AuraSectionHeader(
  title: "Today's missions",
)
```

### With description

```dart
AuraSectionHeader(
  title: 'Just for Cyclists',
  description: 'Other cyclists like you love these.',
)
```

### With trailing chevron and tap handler

```dart
AuraSectionHeader(
  title: 'Popular Rewards',
  trailing: Icon(AuraIcons.forward, size: AuraSpacing.iconSm),
  onTap: () => Navigator.pushNamed(context, '/rewards'),
)
```

### With trailing text link

```dart
AuraSectionHeader(
  title: 'Limited Insurance Offers',
  size: AuraSectionHeaderSize.small,
  trailing: AuraLink(
    text: 'See All',
    onTap: () => navigateToOffers(),
  ),
)
```

### On a dark surface

```dart
Container(
  color: AuraColors.surfaceInverse,
  child: AuraSectionHeader(
    title: 'Featured',
    description: 'Hand-picked by our team.',
    onDark: true,
  ),
)
```

## Accessibility

- Wraps content in `Semantics(header: true, button: onTap != null, excludeSemantics: false)`.
- `semanticLabel` falls back to `title`. Provide a custom label when the title alone lacks context (e.g., `semanticLabel: "Today's missions section, 3 items"`).
- When `onTap` is set, `button: true` tells assistive technology the header is interactive.
- The minimum row height is 28 px, which is below the 48 px touch target guideline. When used as a tappable element, surrounding content padding typically compensates, but verify tap areas in context.

## Do / Don't

| Do | Don't |
|----|-------|
| Use for section titles above grouped list content | Use as a page-level app bar title (use `AuraAppBar`) |
| Pass a `trailing` widget for navigation affordance | Use the deprecated `showChevron` or `action` props |
| Set `onDark: true` when placed on dark surfaces | Hardcode inverse colors manually on the trailing widget |
| Provide `semanticLabel` when the title is ambiguous | Omit accessibility context on tappable headers |
| Keep descriptions short (one line) | Place complex multi-line content in the description |
| Use `AuraSectionHeaderSize.small` for subsections | Mix large and small headers at the same hierarchy level |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraAppBar` | Page-level navigation headers with back buttons |
| `AuraListItem` | Tappable rows within the grouped content below the header |
| `AuraLink` | Inline text links within paragraphs |
| `AuraDivider` | Visual separation between sections (pair with section headers) |
| `AuraCard` | When grouped content needs a contained surface |

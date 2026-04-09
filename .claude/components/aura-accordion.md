# AuraAccordion

Expandable/collapsible section with a tappable header that reveals or hides child content. The toggle indicator is a 24x24 circular button with a rotating chevron. Supports two sizes and an optional subtitle.

**Do not use for:** tabbed navigation (use `AuraTabBar`), single toggle switches (use `AuraSwitch`), or modal content reveals (use `AuraBottomSheet`).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Enum: `AuraAccordionSize`

| Value | Title Style | Vertical Padding | Use Case |
|-------|-------------|------------------|----------|
| `standard` | `labelMdStrong` (14 px, 600) | 12 px | FAQ lists, settings panels, compact content sections |
| `large` | `h2` (20 px, 600) | 16 px | Page-level sections, detail screens, prominent expandable areas |

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `title` | `String` | | Yes | The header title text |
| `subtitle` | `String?` | `null` | No | Optional subtitle displayed below the title |
| `child` | `Widget` | | Yes | The content revealed when expanded |
| `initiallyExpanded` | `bool` | `false` | No | Whether the accordion starts expanded |
| `onExpansionChanged` | `ValueChanged<bool>?` | `null` | No | Called when the expanded state changes |
| `size` | `AuraAccordionSize` | `.standard` | No | Controls title text style and vertical padding |
| `showDivider` | `bool` | `true` | No | Whether to show a bottom divider line |
| `onDark` | `bool` | `false` | No | Set `true` on dark surfaces for correct color resolution |
| `semanticLabel` | `String?` | `null` | No | Screen reader label; falls back to `title` |

## Design Tokens (Internals)

### Color Resolution

Title color resolves via a private `_titleColor` getter. Subtitle and border have separate getters.

| Element | Condition | Token | Resolved Hex |
|---------|-----------|-------|-------------|
| Title | Light | `AuraColors.textSecondary` (neutral700) | #737168 |
| Title | Dark | `AuraColors.textInverse` (white) | #FFFFFF |
| Subtitle | Light | `AuraColors.textSecondary` (neutral700) | #737168 |
| Subtitle | Dark | `AuraColors.textInverseSubtle` (alphaWhite60) | 60% white |
| Divider | Light | `AuraColors.borderSubtle` (neutral200) | #EBE9E1 |
| Divider | Dark | `AuraColors.alphaWhite10` | 10% white |
| Chevron icon | Always | `AuraColors.iconPrimary` (green950) | #042914 |
| Toggle bg | Always | `AuraColors.white` | #FFFFFF |
| Toggle border | Light | `AuraColors.green950Alpha8` | 8% #042914 |
| Toggle border | Dark | `AuraColors.alphaWhite20` | 20% white |
| Toggle shadow | Light | `AuraShadows.small` | 2-layer green950 alpha |
| Toggle shadow | Dark | None | Shadow removed |

### Typography Resolution

| Size | Token | Font | Weight | Size | Line Height | Letter Spacing |
|------|-------|------|--------|------|-------------|----------------|
| Standard | `AuraTextStyles.labelMdStrong` | Inter | 600 | 14 px | 120% | -0.154 px |
| Large | `AuraTextStyles.h2` | Inter | 600 | 20 px | 130% | -0.20 px |
| Subtitle | `AuraTextStyles.paragraphSmall` | Inter | 400 | 14 px | 140% | -0.14 px |

### Spacing Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `AuraSpacing.space16` | 16 px | Header vertical padding (large), content bottom padding |
| `AuraSpacing.space12` | 12 px | Header vertical padding (standard), chevron icon size |
| `AuraSpacing.space8` | 8 px | Gap between text column and toggle button |
| `AuraSpacing.space4` | 4 px | Gap between title and subtitle |
| `AuraSpacing.iconMd` | 24 px | Toggle button width and height |
| `AuraSpacing.borderWidthThin` | 0.5 px | Bottom divider height |
| `AuraSpacing.borderWidthDefault` | 1.0 px | Toggle button border width |

### Motion Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `AuraMotion.durationNormal` | 200 ms | Expand/collapse height animation |
| `AuraMotion.durationFast` | 100 ms | Press opacity feedback animation |
| `AuraMotion.easeInOut` | `Curves.easeInOut` | Animation curve for all transitions |
| `AuraOpacity.pressedFeedback` | 0.65 | iOS-style tap dim opacity |

## Widget Tree

```
Semantics (label: semanticLabel ?? title, expanded: bool, container: true)
 └─ Column (mainAxisSize: min, crossAxisAlignment: stretch)
     ├─ GestureDetector (onTap: _toggle, opaque hit test)
     │   └─ AnimatedOpacity (pressedFeedback / 1.0, durationFast)
     │       └─ Padding (vertical: space12 or space16)
     │           └─ Row
     │               ├─ Expanded → Column
     │               │   ├─ Text (title, labelMdStrong or h2)
     │               │   ├─ [if subtitle] SizedBox(space4)
     │               │   └─ [if subtitle] Text (subtitle, paragraphSmall)
     │               ├─ SizedBox(space8)
     │               └─ Container (iconMd × iconMd, circle, white bg, border, shadow)
     │                   └─ AnimatedBuilder (iconNudge: 0–1px top padding)
     │                       └─ RotationTransition (0–0.5 turns)
     │                           └─ Icon (AuraIcons.expandDown, space12, iconPrimary)
     ├─ ClipRect
     │   └─ AnimatedBuilder (heightFactor: 0.0–1.0)
     │       └─ Align (topCenter)
     │           └─ Padding (bottom: space16)
     │               └─ child
     └─ [if showDivider] Container (borderWidthThin height, borderColor)
```

Key details:
- Uses `GestureDetector` with iOS-style opacity dim instead of Material `InkWell` ripple.
- Chevron rotates 180 degrees on expand. A 1 px optical nudge is animated downward when the chevron points up.
- Content is clipped with `ClipRect` and height-factored to zero when collapsed.
- `Column` uses `MainAxisSize.min`, so the accordion only takes the height it needs.

## Usage Examples

### Basic collapsed accordion

```dart
AuraAccordion(
  title: 'Frequently Asked Questions',
  child: Text('Answer content goes here.'),
)
```

### Initially expanded

```dart
AuraAccordion(
  title: 'Order Details',
  initiallyExpanded: true,
  child: OrderSummaryWidget(),
)
```

### Large size with subtitle

```dart
AuraAccordion(
  title: 'Benefits Overview',
  subtitle: 'Explore what your plan includes',
  size: AuraAccordionSize.large,
  child: BenefitsList(),
)
```

### On a dark surface

```dart
Container(
  color: AuraColors.surfaceInverse,
  padding: EdgeInsets.all(AuraSpacing.space16),
  child: AuraAccordion(
    title: 'Help & Support',
    onDark: true,
    child: SupportContent(),
  ),
)
```

### Without bottom divider

```dart
AuraAccordion(
  title: 'Additional Notes',
  showDivider: false,
  child: Text('No divider below this section.'),
)
```

### Listening to expansion changes

```dart
AuraAccordion(
  title: 'Advanced Settings',
  onExpansionChanged: (isExpanded) {
    analytics.track('settings_accordion', {'expanded': isExpanded});
  },
  child: AdvancedSettingsForm(),
)
```

## Accessibility

- Wraps content in `Semantics(label: ..., expanded: ..., container: true)`.
- `semanticLabel` falls back to `title`. Provide a custom label when the title alone is ambiguous.
- Expanded/collapsed state is announced to assistive technology via the `expanded` property on the Semantics node.
- The full header row is the tap target, which comfortably exceeds the 48 px minimum.
- Chevron rotation provides a non-color visual cue for expansion state.

## Do / Don't

| Do | Don't |
|----|-------|
| Use for collapsible content sections (FAQs, settings) | Use for primary navigation (use tabs or drawers) |
| Set `onDark: true` on dark surfaces | Rely on color alone to indicate expanded state |
| Provide `semanticLabel` when the title is generic ("More") | Nest accordions inside other accordions |
| Use `AuraAccordionSize.large` for page-level sections | Use `large` for dense lists of many items |
| Pass `onExpansionChanged` to track analytics or sync state | Rebuild the entire parent widget on every toggle |
| Set `showDivider: false` when stacking custom-separated groups | Hardcode divider colors or spacing outside the component |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraBottomSheet` | Content that should overlay the screen rather than expand inline |
| `AuraListItem` | Tappable rows that navigate rather than expand content |
| `AuraTabBar` | Switching between multiple content views at the same level |
| `AuraCard` | Static content containers that do not expand/collapse |

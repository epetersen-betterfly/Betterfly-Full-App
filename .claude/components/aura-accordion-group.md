# AuraAccordionGroup

Wraps a list of `AuraAccordion` widgets with consistent layout and optional single-expand behaviour. When `singleExpand` is `true`, expanding one accordion automatically collapses any other open accordion in the group.

**Do not use for:** a single expandable section (use `AuraAccordion` directly), tabbed content (use `AuraTabBar`), or toggling visibility of unrelated content.

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `children` | `List<AuraAccordion>` | | Yes | The accordion widgets to display |
| `singleExpand` | `bool` | `false` | No | Whether only one accordion may be expanded at a time |
| `onDark` | `bool` | `false` | No | Passes `onDark: true` through to every child accordion |
| `semanticLabel` | `String?` | `null` | No | Screen reader label for the group container |

### Child Widget: `AuraAccordion`

Each child accepts these properties (relevant to group behaviour):

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `title` | `String` | | Header title text |
| `subtitle` | `String?` | `null` | Secondary text below the title |
| `child` | `Widget` | | Content revealed when expanded |
| `initiallyExpanded` | `bool` | `false` | Starting state (first match wins in single-expand) |
| `onExpansionChanged` | `ValueChanged<bool>?` | `null` | Forwarded by the group after internal bookkeeping |
| `size` | `AuraAccordionSize` | `.standard` | `.standard` (14 px title) or `.large` (20 px title) |
| `showDivider` | `bool` | `true` | Whether to render a bottom divider |
| `onDark` | `bool` | `false` | OR-ed with the group's `onDark` value |
| `semanticLabel` | `String?` | `null` | Per-item screen reader label; falls back to `title` |

### Enum: `AuraAccordionSize`

| Value | Title Style | Vertical Padding | Use Case |
|-------|-------------|------------------|----------|
| `standard` | `labelMdStrong` (14 px, SemiBold) | 12 px | FAQ lists, settings panels |
| `large` | `h2` (20 px, SemiBold) | 16 px | Page-level sections, detail screens |

## Design Tokens (Internals)

`AuraAccordionGroup` itself holds no token references. All styling is delegated to the child `AuraAccordion` widgets. The tables below document the tokens resolved inside each accordion.

### Color Resolution

| Condition | Token | Base Scale | Hex |
|-----------|-------|------------|-----|
| Title, light | `AuraColors.textSecondary` | neutral700 | #737168 |
| Title, dark | `AuraColors.textInverse` | white | #FFFFFF |
| Subtitle, light | `AuraColors.textSecondary` | neutral700 | #737168 |
| Subtitle, dark | `AuraColors.textInverseSubtle` | alphaWhite60 | 60% white |
| Divider, light | `AuraColors.borderSubtle` | neutral200 | #EBE9E1 |
| Divider, dark | `AuraColors.alphaWhite10` | | 10% white |
| Toggle bg | `AuraColors.white` | | #FFFFFF |
| Toggle border, light | `AuraColors.green950Alpha8` | | 8% #042914 |
| Toggle border, dark | `AuraColors.alphaWhite20` | | 20% white |
| Chevron icon | `AuraColors.iconPrimary` | green950 | #042914 |

### Typography Resolution

| Size | Token | Font | Weight | Size | Line Height | Letter Spacing |
|------|-------|------|--------|------|-------------|----------------|
| Standard | `AuraTextStyles.labelMdStrong` | Inter | 600 | 14 px | 120% | -0.154 px |
| Large | `AuraTextStyles.h2` | Inter | 600 | 20 px | 130% | -0.20 px |
| Subtitle | `AuraTextStyles.paragraphSmall` | Inter | 400 | 14 px | 140% | -0.14 px |

### Spacing & Dimension Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `AuraSpacing.space12` | 12 px | Standard header vertical padding |
| `AuraSpacing.space16` | 16 px | Large header vertical padding; content bottom padding |
| `AuraSpacing.space8` | 8 px | Gap between title column and toggle button |
| `AuraSpacing.space4` | 4 px | Gap between title and subtitle |
| `AuraSpacing.iconMd` | 24 px | Toggle button width and height |
| `AuraSpacing.space12` | 12 px | Chevron icon size |
| `AuraSpacing.borderWidthThin` | 0.5 px | Divider height |
| `AuraSpacing.borderWidthDefault` | 1 px | Toggle button border width |

### Motion Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `AuraMotion.durationNormal` | 200 ms | Expand/collapse height animation |
| `AuraMotion.durationFast` | 100 ms | Press opacity feedback |
| `AuraMotion.easeInOut` | `Curves.easeInOut` | Animation curve for height and chevron rotation |
| `AuraOpacity.pressedFeedback` | 0.65 | Header opacity when pressed |

### Shadow Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `AuraShadows.small` | 0 2 4 green950Alpha4 | Toggle button shadow (light mode only) |

## Widget Tree

```
[if semanticLabel] Semantics (label, container: true)
 └─ Column (mainAxisSize: min, crossAxisAlignment: stretch)
     ├─ _buildChild(0) → AuraAccordion (rebuilt with ValueKey + keySeed)
     ├─ _buildChild(1) → AuraAccordion
     └─ ...

Each AuraAccordion internally:
  Semantics (label, expanded, container: true)
   └─ Column (min, stretch)
       ├─ GestureDetector (tap to toggle)
       │   └─ AnimatedOpacity (press feedback)
       │       └─ Padding (vertical: 12 or 16 px)
       │           └─ Row
       │               ├─ Expanded → Column
       │               │   ├─ Text (title, labelMdStrong or h2)
       │               │   └─ [if subtitle] SizedBox(4) + Text (paragraphSmall)
       │               ├─ SizedBox(8)
       │               └─ Container (24x24 circle, border, shadow)
       │                   └─ RotationTransition (chevron, 0→0.5 turns)
       ├─ ClipRect → Align (heightFactor animation)
       │   └─ Padding (bottom: 16) → child content
       └─ [if showDivider] Container (0.5 px divider)
```

Key details:
- In single-expand mode the group increments a `_keySeed` counter and rebuilds children with `ValueKey('accordion_${index}_$_keySeed')`, forcing the old expanded accordion to reset.
- The group's `onDark` is OR-ed with each child's own `onDark`, so setting it on the group propagates to all children.
- `onExpansionChanged` callbacks on individual children are forwarded after the group updates its internal tracking.

## Usage Examples

### Basic multi-expand group

```dart
AuraAccordionGroup(
  children: [
    AuraAccordion(title: 'Shipping', child: Text('Details...')),
    AuraAccordion(title: 'Returns', child: Text('Details...')),
    AuraAccordion(title: 'Warranty', child: Text('Details...')),
  ],
)
```

### Single-expand (FAQ pattern)

```dart
AuraAccordionGroup(
  singleExpand: true,
  children: [
    AuraAccordion(title: 'What is Aura?', child: Text('...')),
    AuraAccordion(title: 'How do I use tokens?', child: Text('...')),
    AuraAccordion(title: 'Can I customize colors?', child: Text('...')),
  ],
)
```

### With one item initially expanded

```dart
AuraAccordionGroup(
  singleExpand: true,
  children: [
    AuraAccordion(
      title: 'Getting Started',
      initiallyExpanded: true,
      child: Text('Welcome guide content...'),
    ),
    AuraAccordion(title: 'Advanced Usage', child: Text('...')),
  ],
)
```

### Large size with subtitles

```dart
AuraAccordionGroup(
  children: [
    AuraAccordion(
      title: 'Account Settings',
      subtitle: 'Manage your profile and preferences',
      size: AuraAccordionSize.large,
      child: AccountSettingsPanel(),
    ),
    AuraAccordion(
      title: 'Notifications',
      subtitle: 'Control how you receive alerts',
      size: AuraAccordionSize.large,
      child: NotificationSettingsPanel(),
    ),
  ],
)
```

### On a dark surface

```dart
Container(
  color: AuraColors.surfaceInverse,
  padding: EdgeInsets.all(AuraSpacing.space16),
  child: AuraAccordionGroup(
    onDark: true,
    singleExpand: true,
    children: [
      AuraAccordion(title: 'Billing', child: Text('...')),
      AuraAccordion(title: 'Payment Methods', child: Text('...')),
    ],
  ),
)
```

## Accessibility

- When `semanticLabel` is provided, the group is wrapped in `Semantics(label, container: true)` so screen readers announce it as a logical region.
- Each child `AuraAccordion` provides its own `Semantics(label, expanded, container: true)` node, communicating the current expand/collapse state to assistive technology.
- Per-accordion `semanticLabel` falls back to `title`. Provide a custom label when the title alone is ambiguous.
- Focus order follows the natural document order of the children list.
- Press feedback uses opacity (0.65) rather than color change, keeping the interaction visible across both light and dark surfaces.

## Do / Don't

| Do | Don't |
|----|-------|
| Use `singleExpand: true` for FAQ-style content where only one answer should be visible | Nest an `AuraAccordionGroup` inside another accordion group |
| Set `onDark: true` on the group to propagate to all children at once | Set `onDark` individually on each child when they share the same surface |
| Provide `semanticLabel` describing the group purpose (e.g., "Frequently asked questions") | Leave `semanticLabel` empty when the group represents a distinct content region |
| Use `AuraAccordionSize.large` for page-level sections | Mix sizes within a single group (inconsistent visual rhythm) |
| Let the group manage expansion state in single-expand mode | Manually track expanded indices outside the group and fight with its internal state |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraAccordion` | A single expandable section with no sibling coordination |
| `AuraTabBar` | Switching between content views without expand/collapse |
| `AuraListItem` | Tappable rows that navigate rather than reveal inline content |
| `AuraBottomSheet` | Revealing supplementary content in an overlay rather than inline |

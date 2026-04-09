# AuraTooltip

Contextual help overlay that appears on long-press (mobile) or hover (web/desktop). Renders as a dark pill with text content and a triangular arrow indicator positioned above or below the trigger widget.

**Do not use for:** persistent inline help text (use plain `Text`), interactive content inside the overlay (use a popover or bottom sheet), or status indicators (use `AuraTag` or `AuraBadge`).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Enum: `AuraTooltipPosition`

| Value | Arrow Placement | Use Case |
|-------|-----------------|----------|
| `above` | Bottom edge of tooltip body | Default position, action buttons, toolbar items |
| `below` | Top edge of tooltip body | When space above is clipped, navigation bar items |

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `child` | `Widget` | | Yes | The widget that triggers the tooltip |
| `message` | `String` | | Yes | The tooltip message text |
| `position` | `AuraTooltipPosition` | `.above` | No | Preferred position relative to the trigger |
| `waitDuration` | `Duration` | `500 ms` | No | Delay before showing on hover (web/desktop) |
| `showDuration` | `Duration` | `1500 ms` | No | How long the tooltip stays visible after the trigger ends |
| `semanticLabel` | `String?` | `null` | No | Screen reader label; falls back to `message` |

## Design Tokens (Internals)

### Color Resolution

The tooltip uses a single color scheme with no state-dependent variation:

| Element | Token | Base Scale | Hex |
|---------|-------|------------|-----|
| Background fill | `AuraColors.surfaceInverse` | green950 | #042914 |
| Message text | `AuraColors.textInverse` | white | #FFFFFF |

### Typography Resolution

The message text uses `AuraTextStyles.paragraphSmall` with a color override:

| Token | Font | Weight | Size | Line Height | Letter Spacing |
|-------|------|--------|------|-------------|----------------|
| `AuraTextStyles.paragraphSmall` | Inter | 400 | 14 px | 140% | -0.14 px |

The component calls `.copyWith(color: AuraColors.textInverse)` to override the default text color.

### Spacing Tokens

| Token | Value | Usage in Component |
|-------|-------|--------------------|
| `AuraSpacing.space6` | 6 px | Arrow triangle height and half-width |
| `AuraSpacing.space4` | 4 px | Vertical gap between arrow tip and trigger edge |
| `AuraSpacing.space12` | 12 px | Content padding on all four sides |
| `AuraSpacing.space32` | 32 px | Horizontal margin from screen edges |
| `AuraSpacing.radiusMd` | 12 px | Body corner radius (passed to `ShapeDecoration`) |

### Shadow

| Token | Blur | Offset | Color |
|-------|------|--------|-------|
| `AuraShadows.medium` | 16 px | (0, 4) | green950 at 8% alpha |

## Widget Tree

```
Tooltip (Flutter built-in, message, preferBelow, decoration, textStyle, padding, margin)
 └─ [if semanticLabel] Semantics (label: semanticLabel)
     └─ KeyedSubtree (GlobalKey for measurement)
         └─ child
```

Key details:
- Delegates entirely to Flutter's `Tooltip` widget for overlay management, gesture detection, and positioning.
- The component is `StatefulWidget` because it measures the child's height after layout using a `GlobalKey` and `addPostFrameCallback`.
- `Tooltip.verticalOffset` is calculated as `(childHeight / 2) + space4` to convert from center-relative to edge-relative positioning.
- A custom `_TooltipShape` (`ShapeBorder`) draws the rounded rectangle body with an attached arrow triangle.
- Top padding is reduced by 3 px to compensate for the half-leading introduced by the 1.4x line height, making all four sides appear visually equal.

## Usage Examples

### Basic tooltip (above)

```dart
AuraTooltip(
  message: 'Add to favourites',
  child: AuraIconButton(
    icon: AuraIcons.favourite,
    onPressed: _toggle,
  ),
)
```

### Tooltip below the trigger

```dart
AuraTooltip(
  message: 'Settings',
  position: AuraTooltipPosition.below,
  child: AuraIconButton(
    icon: AuraIcons.settings,
    onPressed: _openSettings,
  ),
)
```

### Custom timing

```dart
AuraTooltip(
  message: 'This action cannot be undone',
  waitDuration: const Duration(milliseconds: 200),
  showDuration: const Duration(seconds: 3),
  child: AuraButton(
    label: 'Delete',
    onPressed: _confirmDelete,
  ),
)
```

### With semantic label

```dart
AuraTooltip(
  message: 'Copy link',
  semanticLabel: 'Copy shareable link to clipboard',
  child: AuraIconButton(
    icon: AuraIcons.copy,
    onPressed: _copyLink,
  ),
)
```

## Accessibility

- When `semanticLabel` is provided, the child is wrapped in `Semantics(label: semanticLabel)`.
- When `semanticLabel` is omitted, Flutter's built-in `Tooltip` widget handles semantics using `message`.
- Touch target size depends on the child widget. If the child is smaller than 48 px, wrap it in padding or a `ConstrainedBox`.
- Tooltip content is text-only. Do not rely on the tooltip to convey critical information that is unavailable elsewhere.

## Do / Don't

| Do | Don't |
|----|-------|
| Use for brief, supplementary labels on icon-only buttons | Use for long paragraphs or multi-line instructions |
| Provide `semanticLabel` when `message` is ambiguous | Omit accessibility context on tooltips attached to unlabeled icons |
| Use `AuraTooltipPosition.below` when top space is constrained | Force `.above` in bottom-aligned navigation bars |
| Keep messages under ~60 characters for readability | Place interactive elements (links, buttons) inside the tooltip |
| Let `waitDuration` and `showDuration` use defaults unless UX requires a change | Set `showDuration` to zero, hiding the tooltip before users can read it |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraPopover` | Interactive overlay content (buttons, links, forms) |
| `AuraBottomSheet` | Complex contextual content on mobile |
| `AuraTag` | Persistent inline status labels |
| `AuraIconButton` | Common trigger child for tooltips |

# AuraListItem

Structured list row with optional leading and trailing slots. Use for settings screens, navigation menus, option lists, and data lists where each row represents a single tappable or informational entry.

**Do not use for:** primary actions (use `AuraButton`), inline text links (use `AuraLink`), grid layouts, or card-based content (use `AuraCard`).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Enum: `AuraListItemDensity`

| Value | Min Height | Use Case |
|-------|-----------|----------|
| `standard` | 64 px | Settings rows, navigation menus, option lists |
| `compact` | 48 px | Dense data lists, compact settings, side panels |

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `title` | `String` | | Yes | Primary text content |
| `subtitle` | `String?` | `null` | No | Secondary text below the title |
| `leading` | `Widget?` | `null` | No | Leading widget (icon, avatar, checkbox, etc.) |
| `trailing` | `Widget?` | `null` | No | Trailing widget (icon, badge, toggle, chevron, etc.) |
| `leadingWidth` | `double?` | `null` | No | Width for the leading slot. Defaults to `AuraSpacing.space32` (32 px). Pass a larger value for wide widgets like `AuraImageContainer`. |
| `onTap` | `VoidCallback?` | `null` | No | Tap handler. Pass `null` for non-interactive items. |
| `density` | `AuraListItemDensity` | `.standard` | No | Controls minimum row height |
| `showDivider` | `bool` | `true` | No | Whether to show a bottom divider line |
| `selected` | `bool` | `false` | No | Highlights the row with a tinted background |
| `enabled` | `bool` | `true` | No | Whether the item is interactive. `false` renders disabled text colors. |
| `backgroundColor` | `Color?` | `null` | No | Optional background color. When set, activates compact asymmetric padding and rounded corners. |
| `onDark` | `bool` | `false` | No | Set `true` on dark surfaces for correct color resolution |
| `semanticLabel` | `String?` | `null` | No | Screen reader label; falls back to `title` |

## Design Tokens (Internals)

### Color Resolution

Title and subtitle colors are resolved through private getters based on `enabled` and `onDark`:

| Context | Condition | Token | Base Scale | Hex |
|---------|-----------|-------|------------|-----|
| Title | Enabled, light | `AuraColors.textPrimary` | green950 | #042914 |
| Title | Enabled, dark | `AuraColors.textInverse` | white | #FFFFFF |
| Title | Disabled, light | `AuraColors.textDisabled` | neutral500 | #B4B2AC |
| Title | Disabled, dark | `AuraColors.stateDisabledDarkFg` | alphaWhite40 | 40% white |
| Subtitle | Enabled, light | `AuraColors.textSecondary` | neutral700 | #737168 |
| Subtitle | Enabled, dark | `AuraColors.textInverseSubtle` | alphaWhite60 | 60% white |
| Subtitle | Disabled, light | `AuraColors.textDisabled` | neutral500 | #B4B2AC |
| Subtitle | Disabled, dark | `AuraColors.stateDisabledDarkFg` | alphaWhite40 | 40% white |

Background color resolution via `_backgroundColor`:

| Condition | Token | Hex |
|-----------|-------|-----|
| Selected, light | `AuraColors.surfaceSelectedTint` | green950 at 8% |
| Selected, dark | `AuraColors.stateHoverDark` | alphaWhite10 (10% white) |
| Not selected | `backgroundColor` param or `Colors.transparent` | varies |

Divider color:

| Condition | Token | Hex |
|-----------|-------|-----|
| Light surface | `AuraColors.borderSubtle` | #EBE9E1 |
| Dark surface | `AuraColors.alphaWhite10` | 10% white |

### Typography Resolution

| Element | Token | Font | Weight | Size | Line Height | Letter Spacing |
|---------|-------|------|--------|------|-------------|----------------|
| Title | `AuraTextStyles.h3` | Inter | 600 (SemiBold) | 16 px | 130% | -0.16 px |
| Subtitle | `AuraTextStyles.paragraphSmall` | Inter | 400 (Regular) | 14 px | 140% | -0.14 px |

Both styles have their `color` overridden at render time via `.copyWith(color:)`.

### Spacing Tokens

| Token | Value | Usage in Component |
|-------|-------|--------------------|
| `AuraSpacing.space4` | 4 px | Title-to-subtitle gap; compact row leading padding (all sides) |
| `AuraSpacing.space8` | 8 px | Compact density vertical padding |
| `AuraSpacing.space12` | 12 px | Standard density vertical padding; gap between leading/trailing and content; compact row content vertical padding |
| `AuraSpacing.space16` | 16 px | Horizontal padding; divider indent/endIndent; compact row trailing right padding |
| `AuraSpacing.space32` | 32 px | Default leading slot width |
| `AuraSpacing.heightMd` | 48 px | Compact density minimum height |
| `AuraSpacing.borderWidthThin` | 0.5 px | Divider thickness |
| `AuraSpacing.radiusBase` | 16 px | Border radius when `backgroundColor` is set |

### Motion and Opacity Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `AuraOpacity.pressedFeedback` | 0.65 | Tap feedback opacity when pressed |
| `AuraMotion.durationFast` | 100 ms | `AnimatedOpacity` duration for press feedback |

## Widget Tree

```
Semantics (label: semanticLabel ?? title, enabled:, selected:, button: onTap != null, excludeSemantics: true)
 └─ Column (mainAxisSize: min)
     ├─ [if interactive] GestureDetector (onTap, onTapDown, onTapUp, onTapCancel)
     │   └─ AnimatedOpacity (pressedFeedback / 1.0, durationFast)
     │       └─ DecoratedBox (_backgroundColor, radiusBase if compact row)
     │           └─ ConstrainedBox (minHeight: 64 or 48)
     │               └─ Padding (_padding)
     │                   └─ Row (center)
     │                       ├─ [if leading] Padding → SizedBox(leadingWidth) → Center → leading
     │                       ├─ [if leading] SizedBox(space12)
     │                       ├─ Expanded → Padding → Column
     │                       │   ├─ Text (title, h3 + _titleColor)
     │                       │   ├─ [if subtitle] SizedBox(space4)
     │                       │   └─ [if subtitle] Text (subtitle, paragraphSmall + _subtitleColor)
     │                       ├─ [if trailing] SizedBox(space12)
     │                       └─ [if trailing] Padding → trailing
     └─ [if showDivider] AuraDivider (borderWidthThin, indent: 60 or 16, endIndent: 16)
```

Key details:
- `GestureDetector` with `HitTestBehavior.opaque` wraps the item only when `onTap != null && enabled`.
- Press feedback uses `AnimatedOpacity` rather than `InkWell` ripple.
- When `backgroundColor` is set, the row switches to a compact asymmetric layout with 4 px padding around the leading widget, 12 px vertical padding for content, and 16 px right padding for the trailing slot. The `DecoratedBox` gains rounded corners.
- Divider indent is `space16 + space32 + space12` (60 px) when a leading widget is present, aligning the divider with the title text.

## Usage Examples

### Basic list item

```dart
AuraListItem(
  title: 'Notifications',
  subtitle: 'Manage push and email alerts',
  onTap: () => navigateTo('/settings/notifications'),
)
```

### With leading icon and trailing chevron

```dart
AuraListItem(
  title: 'Account settings',
  leading: Icon(AuraIcons.profile, color: AuraColors.textPrimary),
  trailing: Icon(AuraIcons.forward, color: AuraColors.textSecondary),
  onTap: () => navigateTo('/settings/account'),
)
```

### Compact density

```dart
AuraListItem(
  title: 'Wi-Fi',
  subtitle: 'Connected',
  density: AuraListItemDensity.compact,
  trailing: Icon(AuraIcons.forward),
  onTap: () => openWifiSettings(),
)
```

### Selected item

```dart
AuraListItem(
  title: 'English',
  selected: true,
  trailing: Icon(AuraIcons.check, color: AuraColors.iconAccent),
  onTap: () => selectLanguage('en'),
)
```

### On a dark surface

```dart
Container(
  color: AuraColors.surfaceInverse,
  child: AuraListItem(
    title: 'Dark mode option',
    subtitle: 'Enabled',
    onDark: true,
    onTap: () => toggleDarkMode(),
  ),
)
```

### Disabled item

```dart
AuraListItem(
  title: 'Unavailable setting',
  subtitle: 'Requires admin access',
  enabled: false,
  onTap: () {}, // will not fire while disabled
)
```

### Without divider (last item in a group)

```dart
AuraListItem(
  title: 'Log out',
  showDivider: false,
  onTap: () => logOut(),
)
```

## Accessibility

- Wraps content in `Semantics(label:, enabled:, selected:, button:, excludeSemantics: true)`.
- `semanticLabel` falls back to `title`. Provide a custom label when the title alone is ambiguous (e.g., a row showing only an icon should have an explicit label).
- `button: true` is set when `onTap` is non-null, communicating interactivity to assistive tech.
- `selected: true` is forwarded to the semantics node for selected rows.
- Minimum touch target is 64 px (standard) or 48 px (compact), both meeting the 48 px minimum.
- Disabled state is communicated via `enabled: false` on the Semantics node, and tap handler is suppressed.

## Do / Don't

| Do | Don't |
|----|-------|
| Use for vertically stacked tappable rows | Use as a card or container (use `AuraCard`) |
| Set `onDark: true` on dark surfaces | Rely on `onDark` for theme switching |
| Provide `semanticLabel` when title is ambiguous | Omit accessibility labels on icon-only rows |
| Use `showDivider: false` on the last item in a group | Leave trailing dividers on the final row |
| Pass `enabled: false` to disable interaction | Wrap in `IgnorePointer` or `AbsorbPointer` |
| Use `leadingWidth` for oversized leading widgets | Hardcode padding to compensate for large leading content |
| Use `density: compact` for dense data lists | Reduce spacing with manual padding overrides |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraButton` | Standalone actions, primary/secondary CTAs |
| `AuraLink` | Inline text links within paragraphs |
| `AuraCard` | Content containers with elevation and padding |
| `AuraCheckbox` | Can be used as the `leading` widget for selectable lists |
| `AuraDivider` | Used internally; use directly only for custom separator placement |
| `AuraAccordion` | Expandable/collapsible content sections |

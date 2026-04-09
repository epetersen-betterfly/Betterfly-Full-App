# AuraIcon

A thin wrapper around Flutter's `Icon` widget that applies Aura color and sizing tokens by default. Use this primitive instead of raw `Icon` to ensure consistent icon rendering across the application.

**Layer:** Primitive (compositional building block, not an end-user component).

**Do not use for:** tappable icon actions (use `AuraIconButton`), decorated icons with backgrounds (use `AuraAvatar` with an icon), or purely decorative images (use `Image`).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All primitives, components, and tokens are available from this single barrel import.

## API Reference

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `icon` | `IconData` | | Yes | The icon glyph to display. Use `AuraIcons.*` tokens. |
| `size` | `double` | `AuraSpacing.iconMd` (24) | No | Icon size in logical pixels. Use `AuraSpacing.icon*` tokens. |
| `color` | `Color` | `AuraColors.iconPrimary` | No | Color applied to the icon glyph. Use `AuraColors.icon*` tokens. |
| `semanticLabel` | `String?` | `null` | No | Screen reader label. Recommended for meaningful icons. |

## Design Tokens (Internals)

### Size Tokens

The `size` property accepts any `double`, but should always use an `AuraSpacing.icon*` token:

| Token | Value | Use Case |
|-------|-------|----------|
| `AuraSpacing.iconXs` | 12 px | Icons inside small (36 px) buttons, compact inline elements |
| `AuraSpacing.iconSm` | 16 px | Inline icons, icon buttons in compact layouts, badges |
| `AuraSpacing.iconSmMd` | 20 px | Search field icons, compact action icons, embedded controls |
| `AuraSpacing.iconMd` | 24 px | Standard icon buttons, navigation icons, list item icons (default) |
| `AuraSpacing.iconLg` | 32 px | Featured icons, empty state illustrations, prominent actions |

### Color Tokens

The `color` property accepts any `Color`, but should always use an `AuraColors.icon*` token:

| Token | Base Scale | Hex | Use Case |
|-------|------------|-----|----------|
| `AuraColors.iconPrimary` | green950 | #042914 | Default, high-emphasis icons (default) |
| `AuraColors.iconSecondary` | neutral700 | #737168 | Supporting, lower-emphasis icons |
| `AuraColors.iconDisabled` | neutral500 | #B4B2AC | Disabled or inactive state |
| `AuraColors.iconInverse` | white | #FFFFFF | Icons on dark or inverse surfaces |

### Icon Glyph Tokens

Icon glyphs come from the `AuraIcons` class, which maps semantic names to FontAwesome icons. Examples:

| Token | Glyph | Semantic Purpose |
|-------|-------|------------------|
| `AuraIcons.home` | house | Home navigation |
| `AuraIcons.search` | magnifying glass | Search action |
| `AuraIcons.notification` | bell | Notification indicator |
| `AuraIcons.settings` | gear | Settings access |
| `AuraIcons.favourite` | heart | Favourite/like action |
| `AuraIcons.close` | x mark | Dismiss or close |

## Widget Tree

```
Semantics (label: semanticLabel, excludeSemantics: true)
 └─ Icon (icon, size, color)
```

Key details:
- `Semantics` always wraps the icon, even when `semanticLabel` is `null` (the label simply remains empty).
- `excludeSemantics: true` prevents the child `Icon` from creating its own semantics node.
- No `Material` ancestor is required since `AuraIcon` is not interactive.

## Usage Examples

### Default icon

```dart
AuraIcon(icon: AuraIcons.notification)
```

### Custom size

```dart
AuraIcon(
  icon: AuraIcons.search,
  size: AuraSpacing.iconLg,
)
```

### Custom color

```dart
AuraIcon(
  icon: AuraIcons.favourite,
  color: AuraColors.feedbackError,
)
```

### Icon on a dark surface

```dart
Container(
  color: AuraColors.surfaceInverse,
  padding: EdgeInsets.all(AuraSpacing.space16),
  child: AuraIcon(
    icon: AuraIcons.settings,
    color: AuraColors.iconInverse,
  ),
)
```

### With semantic label for accessibility

```dart
AuraIcon(
  icon: AuraIcons.notification,
  semanticLabel: 'Notifications',
)
```

### Small inline icon

```dart
Row(
  children: [
    AuraIcon(
      icon: AuraIcons.search,
      size: AuraSpacing.iconSm,
      color: AuraColors.iconSecondary,
    ),
    SizedBox(width: AuraSpacing.gapIconText),
    Text('Search'),
  ],
)
```

## Accessibility

- Wraps content in `Semantics(label: semanticLabel, excludeSemantics: true)`.
- Provide a `semanticLabel` for every icon that conveys meaning. Decorative icons paired with visible text can omit it.
- `AuraIcon` is not interactive. Touch targets and focus handling are the responsibility of the parent widget (e.g., `AuraIconButton`, `AuraButton`).
- Never rely on color alone to convey meaning. Pair icons with text labels or use distinct glyph shapes.

## Do / Don't

| Do | Don't |
|----|-------|
| Use `AuraIcon` instead of raw `Icon` for design system consistency | Use raw `Icon(Icons.star)` in components |
| Always reference `AuraSpacing.icon*` tokens for sizing | Pass hardcoded numeric sizes like `size: 24` |
| Always reference `AuraColors.icon*` tokens for color | Pass hardcoded colors like `color: Color(0xFF042914)` |
| Provide `semanticLabel` for meaningful, standalone icons | Omit labels on icons that convey information without text |
| Use `AuraIcons.*` tokens for glyph selection | Reference `FontAwesomeIcons` directly in components |
| Wrap in `AuraIconButton` for tappable icons | Add `GestureDetector` around `AuraIcon` for tap handling |

## Related Primitives and Components

| Widget | When to Use Instead |
|--------|-------------------|
| `AuraIconButton` | Tappable icon action with built-in touch target and feedback |
| `AuraButton` | Action with text label (optionally includes an icon) |
| `AuraAvatar` | Circular container that can display an icon with a background |
| `AuraGlassMorphism` | Frosted-glass container (different primitive category) |
| `AuraGradientBorder` | Gradient stroke technique (different primitive category) |

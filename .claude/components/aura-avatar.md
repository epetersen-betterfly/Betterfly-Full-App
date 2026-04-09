# AuraAvatar

Circular user identity element that displays an image, initials, or a profile icon fallback. Supports five sizes and an optional badge overlay for status indicators.

Rendering priority: `image` > `initials` > icon fallback.

**Do not use for:** decorative icons (use `Icon`), tappable profile actions (wrap in `GestureDetector` or use `AuraIconButton`), or status badges alone (use `AuraBadge`).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Enum: `AuraAvatarSize`

| Value | Diameter | Use Case |
|-------|----------|----------|
| `xs` | 24 px | Compact list items, inline mentions, dense layouts |
| `sm` | 32 px | Comment threads, notification items, chat lists |
| `md` | 40 px | Standard user display, list items, card headers (default) |
| `lg` | 56 px | Profile headers, user details, featured contributors |
| `xl` | 80 px | Profile pages, onboarding, hero user display |

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `size` | `AuraAvatarSize` | `.md` | No | Controls the avatar diameter |
| `image` | `ImageProvider?` | `null` | No | User photo. When provided, fills the circle. |
| `initials` | `String?` | `null` | No | Fallback initials (truncated to 2 characters, uppercased) |
| `backgroundColor` | `Color?` | `null` | No | Override for the fallback circle fill |
| `foregroundColor` | `Color?` | `null` | No | Override for initials text or icon colour |
| `onDark` | `bool` | `false` | No | Set `true` on dark surfaces for correct default colours |
| `badge` | `Widget?` | `null` | No | Overlay widget positioned at bottom-right (e.g. status dot) |
| `semanticLabel` | `String` | | Yes | Screen reader label describing who the avatar represents |

## Design Tokens (Internals)

### Color Resolution

Default colours are resolved via private `_bg` and `_fg` getters. Custom `backgroundColor` / `foregroundColor` override these.

| Role | Light Token | Hex | Dark Token | Hex |
|------|-------------|-----|------------|-----|
| Background | `AuraColors.surfaceSecondary` (sand200) | #E7DEBD | `AuraColors.alphaWhite10` | #1AFFFFFF (10% white) |
| Foreground | `AuraColors.textPrimary` (green950) | #042914 | `AuraColors.iconInverse` (white) | #FFFFFF |
| Border | `AuraColors.alphaBlack5` | #0D000000 (5% black) | `AuraColors.alphaWhite20` | #33FFFFFF (20% white) |

Border width is `AuraSpacing.borderWidthThin` = 0.5 px, applied to all modes.

### Size Tokens

| Size | Token | Value |
|------|-------|-------|
| `xs` | `AuraSpacing.space24` | 24 px |
| `sm` | `AuraSpacing.space32` | 32 px |
| `md` | `AuraSpacing.space40` | 40 px |
| `lg` | `AuraSpacing.heightLg` | 56 px |
| `xl` | `20 * AuraSpacing.du` | 80 px (off-scale, intentional) |

### Icon Size Tokens

| Size | Token | Value |
|------|-------|-------|
| `xs` | `AuraSpacing.iconXs` | 12 px |
| `sm` | `AuraSpacing.iconSm` | 16 px |
| `md` | `AuraSpacing.iconSm` | 16 px |
| `lg` | `AuraSpacing.iconMd` | 24 px |
| `xl` | `AuraSpacing.iconLg` | 32 px |

Fallback icon: `AuraIcons.profile`.

### Typography Tokens

| Size | Token | Font | Weight | Size | Line Height | Letter Spacing |
|------|-------|------|--------|------|-------------|----------------|
| `xs` / `sm` | `AuraTextStyles.labelSm` | Inter | 500 | 12 px | 100% | -0.24 px |
| `md` | `AuraTextStyles.labelMd` | Inter | 500 | 14 px | 100% | -0.14 px |
| `lg` | `AuraTextStyles.labelLg` | Inter | 500 | 16 px | 130% | -0.176 px |
| `xl` | `AuraTextStyles.h2` | Inter | 600 | 20 px | 130% | -0.2 px |

The resolved `_fg` colour is applied via `copyWith(color:)` at render time.

## Widget Tree

```
Semantics (label: semanticLabel, image: image != null, excludeSemantics: true)
 └─ [if badge] Stack (clipBehavior: none)
 │    ├─ Container (circle)
 │    └─ Positioned (left/top: diameter * 0.8536)
 │         └─ FractionalTranslation (offset: -0.5, -0.5)
 │              └─ badge
 └─ [if no badge] Container (circle)
      ├─ decoration: BoxDecoration (circle, color: _bg OR image, border: 0.5px)
      └─ child (only when image == null):
           └─ Center
                ├─ [if initials] Text (uppercased, max 2 chars, _initialsStyle)
                └─ [if no initials] Icon (AuraIcons.profile, _iconSize, _fg)
```

Key details:
- The `Container` uses `BoxShape.circle` for clipping, with `DecorationImage(fit: BoxFit.cover)` when an image is provided.
- Badge is centred on the circle's circumference at the 45-degree bottom-right point using the geometric constant `0.8536` ((1 + cos 45) / 2).
- `FractionalTranslation(offset: -0.5, -0.5)` centres the badge widget over that point.

## Usage Examples

### Image avatar (default size)

```dart
AuraAvatar(
  image: NetworkImage('https://example.com/photo.jpg'),
  semanticLabel: 'Jane Doe',
)
```

### Initials fallback

```dart
AuraAvatar(
  initials: 'JD',
  size: AuraAvatarSize.lg,
  semanticLabel: 'Jane Doe',
)
```

### Icon fallback (no image, no initials)

```dart
AuraAvatar(
  size: AuraAvatarSize.sm,
  semanticLabel: 'Unknown user',
)
```

### With badge overlay

```dart
AuraAvatar(
  image: NetworkImage('https://example.com/photo.jpg'),
  size: AuraAvatarSize.md,
  badge: AuraBadge.dot(color: AuraColors.statusSuccessFill),
  semanticLabel: 'Jane Doe, online',
)
```

### On a dark surface

```dart
Container(
  color: AuraColors.surfaceInverse,
  padding: EdgeInsets.all(AuraSpacing.space16),
  child: AuraAvatar(
    initials: 'AB',
    onDark: true,
    semanticLabel: 'Alex Brown',
  ),
)
```

### Extra-large hero avatar

```dart
AuraAvatar(
  image: NetworkImage('https://example.com/hero.jpg'),
  size: AuraAvatarSize.xl,
  semanticLabel: 'Profile photo',
)
```

## Accessibility

- Wraps content in `Semantics(label: semanticLabel, image: ..., excludeSemantics: true)`.
- `image` flag on the Semantics node is `true` when an `ImageProvider` is supplied, giving screen readers the correct role.
- `semanticLabel` is required. Always describe the person ("Jane Doe"), not the element ("avatar").
- Non-interactive by default. If you wrap in a tap handler, add `Semantics(button: true)` or use `AuraIconButton` instead.
- Colour independence: the icon fallback provides a non-colour identity cue when no image or initials are available.

## Do / Don't

| Do | Don't |
|----|-------|
| Provide a meaningful `semanticLabel` naming the person | Use generic labels like "avatar" or "user icon" |
| Use `onDark: true` on dark surfaces | Manually set `backgroundColor` / `foregroundColor` to replicate dark mode |
| Supply `initials` as a fallback when images may fail to load | Pass long strings to `initials` (only 2 characters are displayed) |
| Use the `badge` slot for status indicators | Stack unrelated widgets on top of the avatar manually |
| Pick the size that matches your layout density | Mix avatar sizes in the same list or row |
| Let the rendering priority handle fallback (image > initials > icon) | Provide both `image` and `initials` expecting both to display |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraBadge` | Standalone status dots or count badges without an avatar |
| `AuraIconButton` | Tappable circular icon actions (not identity display) |
| `AuraListItem` | Row layouts that may contain an avatar in the leading slot |
| `AuraTag` | Non-interactive labels or category badges |

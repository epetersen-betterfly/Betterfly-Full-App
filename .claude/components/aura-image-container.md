# AuraImageContainer

A clipped, square container for images, icons, or illustrations. Provides consistent sizing via `AuraSpacing` image tokens, border radius clipping, an optional border, and a background colour. This is a **primitive** (compositional building block), not an end-user component.

**Use inside:** tile variants of `AuraCheckbox`, `AuraRadioGroup`, list items, or any layout that needs a standardised image slot.

**Do not use for:** circular avatars (use `AuraAvatar`), full-width hero images, or decorative backgrounds.

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Size Tokens

`AuraImageContainer` is sized as a square. Pass any `AuraSpacing.image*` token (or a custom `double`) to the `size` property.

| Token | Value | Use Case |
|-------|-------|----------|
| `AuraSpacing.imageXs` | 32 px | Compact thumbnails in dense tile layouts |
| `AuraSpacing.imageSm` | 40 px | Small thumbnails in tile checkboxes and radios |
| `AuraSpacing.imageMd` | 48 px | Standard tile image slot (default) |
| `AuraSpacing.imageLg` | 64 px | Prominent tile images for onboarding flows |
| `AuraSpacing.imageXl` | 96 px | Large product images, marketplace cards |

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `child` | `Widget` | | Yes | Content displayed inside the container (Image, Icon, etc.) |
| `size` | `double` | `AuraSpacing.imageMd` (48 px) | No | Width and height of the square container |
| `borderRadius` | `BorderRadius` | `BorderRadius.all(Radius.circular(AuraSpacing.radiusSm))` | No | Corner rounding. Defaults to 8 px. |
| `backgroundColor` | `Color` | `AuraColors.surfaceSunken` | No | Background colour behind the child |
| `borderColor` | `Color?` | `null` | No | Optional border colour. Pass `null` for no border. |
| `borderWidth` | `double` | `AuraSpacing.borderWidthDefault` (1 px) | No | Border stroke width when `borderColor` is provided |
| `clipBehavior` | `Clip` | `Clip.antiAlias` | No | Clip behaviour for smooth image edges |
| `semanticLabel` | `String?` | `null` | No | Screen-reader label. When provided, wraps in `Semantics(image: true)`. |

## Design Tokens (Internals)

### Colour Resolution

| Usage | Token | Base Scale | Hex |
|-------|-------|------------|-----|
| Default background | `AuraColors.surfaceSunken` | neutral300 | #DFDED8 |
| Common border choice | `AuraColors.borderSubtle` | neutral200 | (consumer-supplied) |

The background and border colours are fully overridable via constructor parameters. The table above shows the defaults and a commonly paired border token.

### Spacing Tokens

| Token | Value | Usage in Primitive |
|-------|-------|--------------------|
| `AuraSpacing.imageMd` | 48 px | Default width and height |
| `AuraSpacing.radiusSm` | 8 px | Default border radius |
| `AuraSpacing.borderWidthDefault` | 1 px | Default border stroke width |

## Widget Tree

```
[if semanticLabel] Semantics (label, image: true, excludeSemantics: true)
 └─ ClipRRect (borderRadius, clipBehavior)
     └─ Container (width: size, height: size)
         ├─ BoxDecoration (color, borderRadius, optional Border.all)
         └─ child
```

Key details:
- `ClipRRect` sits outside `Container` so the child content (e.g. a network image) is clipped to the rounded corners.
- `BoxDecoration` replicates the same `borderRadius` for the background fill and optional border stroke.
- `Semantics` is only added when `semanticLabel` is non-null, keeping the tree minimal for decorative images.

## Usage Examples

### Default medium container with a network image

```dart
AuraImageContainer(
  child: Image.network(
    'https://example.com/photo.jpg',
    fit: BoxFit.cover,
  ),
)
```

### Small container with a custom background

```dart
AuraImageContainer(
  size: AuraSpacing.imageSm,
  backgroundColor: AuraColors.surfaceSunken,
  child: Icon(AuraIcons.gift, color: AuraColors.iconPrimary),
)
```

### Large container with a border

```dart
AuraImageContainer(
  size: AuraSpacing.imageLg,
  borderColor: AuraColors.borderSubtle,
  semanticLabel: 'Product thumbnail',
  child: Image.asset('assets/product.png', fit: BoxFit.cover),
)
```

### Extra-small compact thumbnail

```dart
AuraImageContainer(
  size: AuraSpacing.imageXs,
  borderRadius: BorderRadius.all(
    Radius.circular(AuraSpacing.radiusXs),
  ),
  child: Image.network(url, fit: BoxFit.cover),
)
```

### Inside a tile checkbox

```dart
AuraCheckbox.tile(
  value: isSelected,
  onChanged: (v) => toggle(v),
  leading: AuraImageContainer(
    semanticLabel: 'Reward image',
    child: Image.network(rewardUrl, fit: BoxFit.cover),
  ),
  title: 'Daily reward',
)
```

## Accessibility

- When `semanticLabel` is provided, the primitive wraps content in `Semantics(label: ..., image: true, excludeSemantics: true)`.
- Decorative images (those that add no informational value) can omit `semanticLabel`, which keeps the node out of the accessibility tree.
- For meaningful images (product photos, reward thumbnails), always provide a descriptive `semanticLabel`.
- The primitive is non-interactive, so touch target size and focus handling do not apply.

## Do / Don't

| Do | Don't |
|----|-------|
| Use `AuraSpacing.image*` tokens for the `size` property | Hardcode pixel values like `size: 48` |
| Provide `semanticLabel` for meaningful images | Omit labels on product photos or reward images |
| Pair with `BoxFit.cover` on child images for consistent fill | Let child images overflow or stretch without a fit mode |
| Use `AuraColors.borderSubtle` for a light border | Use raw `Color(0xFF...)` values for `borderColor` |
| Nest inside tile components (`AuraCheckbox.tile`, `AuraRadioGroup`) | Use as a standalone tappable element (wrap in `GestureDetector` if needed) |

## Related Primitives and Components

| Widget | When to Use Instead |
|--------|-------------------|
| `AuraAvatar` | Circular user profile images or initials |
| `AuraSurface` | General-purpose container with elevation, not specifically for images |
| `AuraGlassMorphism` | Frosted-glass backdrop effect behind content |
| `AuraCheckbox.tile` | Selectable tile that accepts a leading image slot |
| `AuraRadioGroup` | Radio selection tiles with image thumbnails |

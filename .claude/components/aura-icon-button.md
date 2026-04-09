# AuraIconButton

A circular button containing only an icon, supporting three sizes (large, medium, small) and four visual variants (primary, secondary, tertiary, glass). Used for icon-only actions where a text label is unnecessary.

**Do not use for:** text-labelled actions (use `AuraButton`), inline text links (use `AuraLink`), or decorative non-interactive icons (use `Icon` directly).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Enum: `AuraIconButtonSize`

| Value | Container | Icon Size | Use Case |
|-------|-----------|-----------|----------|
| `large` | 56 px | 20 px | Featured actions, floating action buttons, empty states |
| `medium` | 48 px | 16 px | Standard icon buttons, navigation bar items |
| `small` | 36 px | 12 px | Inline actions, compact toolbars, dense layouts |

### Enum: `AuraIconButtonVariant`

| Value | Description |
|-------|-------------|
| `primary` | Filled dark green circle with white icon. Inverts to white fill with dark icon when `onDark` is true. |
| `secondary` | Subtle filled circle with low-opacity background. Green tint on light, translucent white on dark. |
| `tertiary` | Ghost circle with no border or background. Icon switches to white on dark surfaces. |
| `glass` | Glass circle with gradient rim stroke via `CustomPainter`. White fill on light, translucent white fill on dark. |

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `icon` | `IconData` | | Yes | The icon to display |
| `onPressed` | `VoidCallback?` | `null` | No | Tap handler. Pass `null` to render disabled. |
| `size` | `AuraIconButtonSize` | `.medium` | No | Controls container and icon dimensions |
| `variant` | `AuraIconButtonVariant` | `.secondary` | No | Controls visual style |
| `onDark` | `bool` | `false` | No | Set `true` on dark surfaces for correct color inversion |
| `semanticLabel` | `String` | | Yes | Screen reader label (required for icon-only buttons) |
| `iconSize` | `double?` | `null` | No | Override for icon size in logical pixels |
| `iconOffset` | `Offset?` | `null` | No | Visual nudge to correct optical alignment of asymmetric glyphs |
| `blur` | `bool` | `false` | No | Applies `BackdropFilter` with `ClipOval` for a frosted backdrop effect |
| `badge` | `Widget?` | `null` | No | Badge overlay (e.g. `AuraBadge`) positioned at top-right |

## Design Tokens (Internals)

### Color Resolution by Variant

**Primary**

| Condition | Fill Token | Icon Token |
|-----------|-----------|------------|
| Enabled, light | `AuraColors.interactivePrimaryDefault` (green950, #042914) | `AuraColors.iconInverse` (white) |
| Enabled, dark | `AuraColors.surfaceRaised` (white) | `AuraColors.iconPrimary` (green950) |
| Disabled, light | `AuraColors.surfaceDisabled` (neutral200) | `AuraColors.iconDisabled` (neutral500) |
| Disabled, dark | `AuraColors.stateDisabledDarkBg` (10% white) | `AuraColors.stateDisabledDarkFg` (40% white) |

**Secondary**

| Condition | Fill Token | Icon Token |
|-----------|-----------|------------|
| Enabled, light | `AuraColors.green950Alpha12` (12% green950) | `AuraColors.iconPrimary` (green950) |
| Enabled, dark | `AuraColors.alphaWhite10` (10% white) | `AuraColors.iconInverse` (white) |
| Disabled, light | `AuraColors.surfaceDisabled` | `AuraColors.iconDisabled` |
| Disabled, dark | `AuraColors.stateDisabledDarkBg` | `AuraColors.stateDisabledDarkFg` |

**Tertiary**

| Condition | Fill Token | Icon Token |
|-----------|-----------|------------|
| Enabled, light | `Colors.transparent` | `AuraColors.iconPrimary` (green950) |
| Enabled, dark | `Colors.transparent` | `AuraColors.iconInverse` (white) |
| Disabled, light | `Colors.transparent` | `AuraColors.iconDisabled` |
| Disabled, dark | `Colors.transparent` | `AuraColors.stateDisabledDarkFg` |

**Glass** (uses `_GlassRimPainter` for fill and rim)

| Condition | Fill | Rim Top | Rim Bottom | Icon Token |
|-----------|------|---------|------------|------------|
| Light | `AuraColors.surfaceRaised` (white) | `AuraColors.green950Alpha4` | `AuraColors.green950Alpha8` | `AuraColors.iconPrimary` |
| Dark | `AuraColors.alphaWhite12` (12% white) | `AuraColors.alphaWhite8` | `AuraColors.alphaWhite20` | `AuraColors.iconInverse` |

### Overlay Colors (all variants)

| State | Light Token | Dark Token |
|-------|-------------|------------|
| Pressed | `AuraColors.statePressedLight` (12% green950) | `AuraColors.statePressedDark` (20% white) |
| Hovered | `AuraColors.stateHoverLight` (8% green950) | `AuraColors.stateHoverDark` (10% white) |

### Spacing Tokens

| Token | Value | Usage in Component |
|-------|-------|--------------------|
| `AuraSpacing.heightLg` | 56 px | Large container diameter |
| `AuraSpacing.heightMd` | 48 px | Medium container diameter |
| `AuraSpacing.heightSm` | 36 px | Small container diameter |
| `AuraSpacing.iconSmMd` | 20 px | Default icon size for large |
| `AuraSpacing.iconSm` | 16 px | Default icon size for medium |
| `AuraSpacing.iconXs` | 12 px | Default icon size for small |
| `AuraSpacing.blurDefault` | 10 sigma | Backdrop blur intensity when `blur: true` |
| `AuraSpacing.space16` | 16 px | Badge overflow box allowance |
| `AuraSpacing.borderWidthDefault` | 1 px | Glass rim stroke width |

## Widget Tree

```
Semantics (button: true, enabled: !disabled, label: semanticLabel)
 └─ [variant builder]
     └─ SizedBox (_containerSize x _containerSize)
         └─ IconButton (style: variant-specific ButtonStyle, shape: CircleBorder)
             └─ Icon (_iconSize) or Transform.translate(iconOffset) → Icon

 [if blur: true] — wraps the Semantics node:
   ClipOval → BackdropFilter (blurDefault sigma) → [above tree]

 [if badge != null] — wraps everything in:
   SizedBox → OverflowBox → Stack
     ├─ [button tree]
     └─ Positioned (45-degree offset) → FractionalTranslation(-0.5, -0.5) → badge

 [glass variant] — wraps IconButton in:
   CustomPaint (_GlassRimPainter) → SizedBox → IconButton
```

Key details:
- All variants use `CircleBorder` shape and zero padding inside the `ButtonStyle`.
- Container sizing is handled by a wrapping `SizedBox`, not by the `IconButton` itself.
- Glass variant paints its fill and gradient rim stroke via `_GlassRimPainter` (`CustomPainter`), with the `IconButton` background set to transparent.
- Badge positioning uses a 45-degree offset from centre (`sqrt(2)/2` factor) so the badge sits on the circle edge.
- Blur is applied before the badge layer so badges are never clipped by the oval mask.

## Usage Examples

### Basic icon button

```dart
AuraIconButton(
  icon: AuraIcons.close,
  onPressed: () => Navigator.pop(context),
  semanticLabel: 'Close',
)
```

### Primary variant, large size

```dart
AuraIconButton(
  icon: AuraIcons.add,
  variant: AuraIconButtonVariant.primary,
  size: AuraIconButtonSize.large,
  onPressed: () => createItem(),
  semanticLabel: 'Create new item',
)
```

### Glass variant on a dark surface

```dart
AuraIconButton(
  icon: AuraIcons.search,
  variant: AuraIconButtonVariant.glass,
  onDark: true,
  onPressed: () => openSearch(),
  semanticLabel: 'Search',
)
```

### With badge overlay

```dart
AuraIconButton(
  icon: AuraIcons.notification,
  badge: AuraBadge(
    variant: AuraBadgeVariant.dot,
    color: AuraBadgeColor.error,
  ),
  onPressed: () => openNotifications(),
  semanticLabel: 'Notifications, new alerts',
)
```

### With backdrop blur

```dart
AuraIconButton(
  icon: AuraIcons.menu,
  variant: AuraIconButtonVariant.secondary,
  blur: true,
  onPressed: () => openMenu(),
  semanticLabel: 'Menu',
)
```

### With icon offset for optical correction

```dart
AuraIconButton(
  icon: AuraIcons.cart,
  iconOffset: Offset(-1, 0),
  onPressed: () => openCart(),
  semanticLabel: 'Cart',
)
```

### Disabled state

```dart
AuraIconButton(
  icon: AuraIcons.delete,
  onPressed: null,
  semanticLabel: 'Delete',
)
```

## Accessibility

- Wraps content in `Semantics(label:, button: true, enabled:, excludeSemantics: true)`.
- `semanticLabel` is a **required** parameter because icon-only buttons have no visible text for screen readers.
- Disabled state is communicated via `enabled: false` on the Semantics node and through `WidgetState.disabled` in the `ButtonStyle`.
- The medium (48 px) and large (56 px) sizes meet the 48 px minimum touch target. The small size (36 px) falls below the minimum; wrap in padding or `ConstrainedBox` when used in isolation.
- Color is not the sole state indicator: disabled buttons also block the `onPressed` callback.

## Do / Don't

| Do | Don't |
|----|-------|
| Use for icon-only actions (close, search, menu) | Use for labelled actions (use `AuraButton` instead) |
| Provide a descriptive `semanticLabel` | Leave `semanticLabel` as an empty string |
| Set `onDark: true` on dark or inverse surfaces | Rely on `onDark` for app-wide theme switching |
| Use `iconOffset` to fix optically misaligned glyphs | Use `Transform` wrappers outside the component for alignment |
| Pass `onPressed: null` to disable | Wrap in `IgnorePointer` or `AbsorbPointer` to disable |
| Use `badge` for notification indicators | Stack a separate badge widget on top manually |
| Use `small` size only in dense toolbars with adequate surrounding padding | Use `small` size as a standalone tap target without extra hit area |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraButton` | Actions that need a text label or text + icon |
| `AuraLink` | Inline tappable text in body copy |
| `AuraBadge` | Commonly composed as the `badge` parameter |
| `AuraBottomNavBar` | Navigation bar with multiple icon destinations |
| `AuraAppBar` | App bar that may contain icon buttons as actions |

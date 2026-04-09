# AuraBackButton

A glass-styled circular navigation button for returning to the previous screen. Wraps `AuraIconButton` with the `glass` variant, backdrop blur, and pre-configured "Go back" semantics.

**Use for:** app bar back navigation, standalone overlay back buttons on content-heavy screens, transparent or blurred navigation bars.

**Do not use for:** generic icon actions (use `AuraIconButton`), text-based back links (use `AuraLink`), or forward navigation (use a custom `AuraIconButton` with `AuraIcons.forward`).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `onPressed` | `VoidCallback?` | `null` | No | Tap handler. Pass `null` to render disabled. |
| `onDark` | `bool` | `false` | No | Set `true` when placed on a dark or inverse surface. |
| `semanticLabel` | `String` | `'Go back'` | No | Screen reader label for the button. |

## Design Tokens (Internals)

`AuraBackButton` delegates all rendering to `AuraIconButton(variant: .glass, blur: true)`. The tokens below are resolved by that delegation chain.

### Icon

| Token | Resolved Value | Usage |
|-------|---------------|-------|
| `AuraIcons.back` | `FontAwesomeIcons.chevronLeft` | Back arrow glyph |
| `AuraSpacing.space20` | 20 px | Icon size override passed to `AuraIconButton.iconSize` |

### Container

| Token | Resolved Value | Usage |
|-------|---------------|-------|
| `AuraSpacing.heightMd` (via `space48`) | 48 px | Circular container diameter (medium, the default size) |
| `AuraSpacing.blurDefault` (via `blur10`) | 10 px sigma | Backdrop blur applied by `ClipOval` + `BackdropFilter` |
| `AuraSpacing.borderWidthDefault` (via `borderWidth1`) | 1 px | Glass rim stroke width |

### Color: Glass Variant (light surface, `onDark: false`)

| Role | Token | Base Scale | Hex |
|------|-------|------------|-----|
| Fill | `AuraColors.surfaceRaised` | white | #FFFFFF |
| Icon (enabled) | `AuraColors.iconPrimary` | green950 | #042914 |
| Icon (disabled) | `AuraColors.iconDisabled` | neutral500 | #B4B2AC |
| Fill (disabled) | `AuraColors.surfaceDisabled` | neutral200 | #EBE9E1 |
| Rim top | `AuraColors.green950Alpha4` | green950 @ 4% | #0A042914 |
| Rim bottom | `AuraColors.green950Alpha8` | green950 @ 8% | #14042914 |
| Hover overlay | `AuraColors.stateHoverLight` | green950Alpha8 | #14042914 |
| Press overlay | `AuraColors.statePressedLight` | green950Alpha12 | #1F042914 |

### Color: Glass Variant (dark surface, `onDark: true`)

| Role | Token | Base Scale | Hex |
|------|-------|------------|-----|
| Fill | `AuraColors.alphaWhite12` | white @ 12% | #1FFFFFFF |
| Icon (enabled) | `AuraColors.iconInverse` | white | #FFFFFF |
| Icon (disabled) | `AuraColors.stateDisabledDarkFg` | alphaWhite40 | #66FFFFFF |
| Fill (disabled) | `AuraColors.stateDisabledDarkBg` | alphaWhite10 | #1AFFFFFF |
| Rim top | `AuraColors.alphaWhite8` | white @ 8% | #14FFFFFF |
| Rim bottom | `AuraColors.alphaWhite20` | white @ 20% | #33FFFFFF |
| Hover overlay | `AuraColors.stateHoverDark` | alphaWhite10 | #1AFFFFFF |
| Press overlay | `AuraColors.statePressedDark` | alphaWhite20 | #33FFFFFF |

## Widget Tree

```
AuraBackButton
 └─ AuraIconButton (variant: glass, blur: true, iconSize: 20px)
     └─ ClipOval
         └─ BackdropFilter (sigmaX/Y: 10)
             └─ Semantics (button: true, enabled: ..., label: semanticLabel)
                 └─ CustomPaint (_GlassRimPainter)
                     └─ SizedBox (48 x 48)
                         └─ IconButton (CircleBorder, transparent bg)
                             └─ Icon (AuraIcons.back, 20px)
```

Key details:
- `ClipOval` + `BackdropFilter` creates the frosted glass blur beneath the button.
- `_GlassRimPainter` draws a filled circle and a gradient rim stroke using `CustomPaint`.
- The container is always 48 px (medium default size). There is no size prop on `AuraBackButton`.
- The icon is 20 px, slightly larger than the medium default (16 px), for better visual weight in navigation contexts.

## Usage Examples

### Basic back navigation

```dart
AuraBackButton(
  onPressed: () => Navigator.of(context).pop(),
)
```

### Inside an AuraAppBar

```dart
AuraAppBar(
  leading: AuraBackButton(
    onPressed: () => Navigator.of(context).pop(),
  ),
  title: 'Settings',
)
```

### On a dark surface

```dart
Stack(
  children: [
    // Full-bleed hero image
    Image.asset('assets/hero.jpg', fit: BoxFit.cover),
    Positioned(
      top: AuraSpacing.space16,
      left: AuraSpacing.space16,
      child: AuraBackButton(
        onPressed: () => Navigator.of(context).pop(),
        onDark: true,
      ),
    ),
  ],
)
```

### Custom semantic label

```dart
AuraBackButton(
  onPressed: () => Navigator.of(context).pop(),
  semanticLabel: 'Return to mission list',
)
```

### Disabled state

```dart
const AuraBackButton(
  onPressed: null, // renders in disabled style
)
```

### With a named route

```dart
AuraBackButton(
  onPressed: () => Navigator.of(context).pushReplacementNamed('/home'),
)
```

## Accessibility

- Delegates to `AuraIconButton`, which wraps content in `Semantics(button: true, enabled: ..., excludeSemantics: true)`.
- `semanticLabel` defaults to `'Go back'`. Provide a custom label when the destination is not obvious from context (e.g., `'Return to mission list'`).
- Disabled state is communicated via `enabled: false` on the Semantics node.
- The 48 px container meets the WCAG minimum 48 x 48 touch target.
- The back arrow icon provides a directional cue independent of color.

## Do / Don't

| Do | Don't |
|----|-------|
| Use for screen-level back navigation | Use for generic icon actions (use `AuraIconButton`) |
| Place inside `AuraAppBar.leading` for consistent positioning | Place raw inside a `Row` without alignment consideration |
| Set `onDark: true` when overlaying images or dark surfaces | Assume light mode works on all backgrounds |
| Provide a descriptive `semanticLabel` when context is ambiguous | Leave the default label when the destination is non-obvious |
| Pass `onPressed: null` to disable | Wrap in `IgnorePointer` or `AbsorbPointer` to disable |
| Let the 48 px container handle touch targets | Add extra padding to inflate the tap area |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraIconButton` | Any non-back icon action, or when you need size/variant control |
| `AuraAppBar` | Full navigation bar that typically hosts `AuraBackButton` as its leading widget |
| `AuraLink` | Text-based back navigation in inline contexts |
| `AuraButton` | Standalone back actions with a text label |

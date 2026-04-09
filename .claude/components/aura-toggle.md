# AuraToggle

An on/off switch with an optional text label. Uses Aura foundation tokens for consistent colours and motion. The track has a subtle 1 px solid border for depth.

**Do not use for:** selecting from multiple options (use `AuraRadio` or `AuraCheckbox`), triggering immediate actions (use `AuraButton`), or displaying read-only status (use `AuraTag`).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Enum: `AuraToggleVariant`

| Value | Description | Use Case |
|-------|-------------|----------|
| `standard` | Primary interactive colours for the track | Settings, preferences, feature flags |
| `highlight` | Bright lime track when on | Prominent opt-ins, feature activations, onboarding |

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `value` | `bool` | | Yes | Whether the toggle is currently on |
| `onChanged` | `ValueChanged<bool>?` | `null` | No | Callback when toggled. Pass `null` to render disabled. |
| `label` | `String?` | `null` | No | Optional text label displayed beside the toggle |
| `onDark` | `bool` | `false` | No | Set `true` on dark surfaces for correct disabled/label colors |
| `variant` | `AuraToggleVariant` | `.standard` | No | Controls the visual style of the track |
| `semanticLabel` | `String?` | `null` | No | Screen reader label; falls back to `label` |

## Design Tokens (Internals)

### Track Color Resolution

The track fill is resolved via a private `_trackColor` getter:

| Condition | Token | Base Scale | Hex |
|-----------|-------|------------|-----|
| On, enabled | `AuraColors.statusInfoDefault` | lime500 | #E8FB10 |
| Off, light surface | `AuraColors.borderDefault` | neutral400 | #D4D2CB |
| Off, dark surface | `AuraColors.alphaWhite20` | alphaWhite20 | 20% white |
| Disabled, light surface | `AuraColors.surfaceDisabled` | neutral200 | #EBE9E1 |
| Disabled, dark surface | `AuraColors.stateDisabledDarkBg` | alphaWhite10 | 10% white |

### Track Border Resolution

The border color is resolved via `_trackBorderColor`:

| Condition | Token | Hex |
|-----------|-------|-----|
| Rest (all states except focus) | `AuraColors.stateHoverLight` | 8% green950 |
| Focused, light surface | `AuraColors.interactivePrimaryDefault` | #042914 |
| Focused, dark surface | `AuraColors.alphaWhite60` | 60% white |

### Thumb Color Resolution

| Condition | Token | Hex |
|-----------|-------|-----|
| Enabled | `AuraColors.interactivePrimaryDefault` | #042914 |
| Disabled | `AuraColors.textOnDisabled` | #B4B2AC |

### Label Color Resolution

When `label` is set, the text color resolves as follows:

| Condition | Token | Hex |
|-----------|-------|-----|
| Enabled, light surface | `AuraColors.textPrimary` | #042914 |
| Enabled, dark surface | `AuraColors.textInverse` | #FFFFFF |
| Disabled, light surface | `AuraColors.textDisabled` | #B4B2AC |
| Disabled, dark surface | `AuraColors.stateDisabledDarkFg` | 40% white |

### Typography

| Token | Font | Weight | Size | Line Height | Letter Spacing |
|-------|------|--------|------|-------------|----------------|
| `AuraTextStyles.paragraphRegular` | Inter | 400 | 16 px | 140% | -0.16 px |

Applied to the label text only.

### Spacing Tokens

| Token | Raw Value | Usage in Component |
|-------|-----------|-------------------|
| `AuraSpacing.toggleTrackWidth` | 56 px | Track outer width |
| `AuraSpacing.toggleTrackHeight` | 30 px | Track outer height |
| `AuraSpacing.toggleTrackPadding` | 2 px | Inner padding between track edge and thumb |
| `AuraSpacing.toggleThumb` | 26 px | Thumb diameter (circle) |
| `AuraSpacing.space48` | 48 px | Minimum touch target height (`ConstrainedBox`) |
| `AuraSpacing.space12` | 12 px | Gap between label and toggle |
| `AuraSpacing.radiusFull` | 100 px | Track and InkWell border radius (pill shape) |
| `AuraSpacing.borderWidthDefault` | 1 px | Track border stroke width |

### Motion Tokens

| Token | Raw Value | Usage in Component |
|-------|-----------|-------------------|
| `AuraMotion.durationNormal` | 200 ms | `AnimatedContainer` and `AnimatedAlign` duration |
| `AuraMotion.easeInOut` | `Curves.easeInOut` | Animation curve for track color and thumb slide |

## Widget Tree

```
Semantics (toggled: value, enabled: !disabled, label: semanticLabel ?? label)
 └─ Focus (focusNode)
     └─ ConstrainedBox (minHeight: space48)
         └─ Material (transparency)
             └─ InkWell (onTap or null, radiusFull)
                 └─ Center
                     └─ AnimatedContainer (track: width, height, color, border)
                         └─ AnimatedAlign (centerLeft ↔ centerRight)
                             └─ Container (thumb: circle, toggleThumb size)
```

When `label` is set, the entire toggle is wrapped in a tappable `Row`:

```
InkWell (onTap or null)
 └─ Row (mainAxisSize: min)
     ├─ Flexible → Text (label, paragraphRegular)
     ├─ SizedBox (space12)
     └─ [toggle widget above]
```

Key details:
- `ConstrainedBox` with min height 48 px ensures the touch target meets accessibility guidelines.
- `AnimatedContainer` smoothly transitions track color; `AnimatedAlign` slides the thumb.
- `Material(transparency)` is required for `InkWell` ripple to render without a background.
- When a label is present, the outer `InkWell` makes the entire row tappable.

## Usage Examples

### Basic toggle

```dart
AuraToggle(
  value: isEnabled,
  onChanged: (v) => setState(() => isEnabled = v),
)
```

### With label

```dart
AuraToggle(
  value: pushNotifications,
  label: 'Push notifications',
  onChanged: (v) => setState(() => pushNotifications = v),
)
```

### Highlight variant

```dart
AuraToggle(
  value: featureActive,
  label: 'Activate new feature',
  variant: AuraToggleVariant.highlight,
  onChanged: (v) => setState(() => featureActive = v),
)
```

### On a dark surface

```dart
Container(
  color: AuraColors.surfaceInverse,
  padding: EdgeInsets.all(AuraSpacing.space16),
  child: AuraToggle(
    value: darkMode,
    label: 'Dark mode',
    onDark: true,
    onChanged: (v) => setState(() => darkMode = v),
  ),
)
```

### Disabled toggle

```dart
const AuraToggle(
  value: true,
  label: 'Currently locked',
  onChanged: null, // renders in disabled colors
)
```

## Accessibility

- Wraps content in `Semantics(toggled: value, enabled: ..., excludeSemantics: true)`.
- `semanticLabel` falls back to `label`. Provide a custom label when no visible label is present or when the label text is ambiguous.
- Disabled state is communicated to assistive tech via `enabled: false` on the Semantics node.
- Focus is managed by a dedicated `FocusNode`. When focused, the track border switches to `interactivePrimaryDefault` (light) or `alphaWhite60` (dark) for a visible focus ring.
- `ConstrainedBox` guarantees a minimum 48 px touch target height.
- On/off state is conveyed by thumb position (left vs. right) in addition to track color, so it does not rely on color alone.

## Do / Don't

| Do | Don't |
|----|-------|
| Use for binary on/off settings (notifications, features, preferences) | Use for multi-option selection (use radio buttons or checkboxes) |
| Provide a `label` so users understand what the toggle controls | Leave the toggle without any label or semantic context |
| Set `onDark: true` on dark surfaces | Rely on `onDark` for full theme switching (use `AuraColorScheme`) |
| Pass `onChanged: null` to disable | Wrap in `IgnorePointer` or `AbsorbPointer` to disable |
| Use `highlight` variant for prominent opt-in moments | Use `highlight` for routine settings where `standard` is sufficient |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraCheckbox` | Multiple items that can be independently selected |
| `AuraRadio` | Mutually exclusive selection from a group |
| `AuraButton` | Triggering an immediate action rather than toggling state |
| `AuraSwitch` | If a platform-native switch appearance is required |
| `AuraTag` | Displaying a read-only status indicator |

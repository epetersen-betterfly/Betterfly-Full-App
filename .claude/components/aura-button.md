# AuraButton

Pill-shaped button supporting three sizes (large, medium, small) and six variants (primary, secondary, tertiary, destructive, special, text). Each variant adapts for light and dark surfaces via the `onDark` flag.

**Do not use for:** inline text links (use `AuraLink`), icon-only taps (use `AuraIconButton`), toggles or selections (use `AuraChip` or `AuraToggle`).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Enum: `AuraButtonSize`

| Value | Height | Radius | Use Case |
|-------|--------|--------|----------|
| `large` | 56 px | 100 px (pill) | Hero sections, featured CTAs |
| `medium` | 48 px | 32 px | Standard CTAs, form actions |
| `small` | 36 px | 100 px (pill) | Inline actions, compact layouts |

### Enum: `AuraButtonVariant`

| Value | Light Surface | Dark Surface (`onDark: true`) |
|-------|---------------|-------------------------------|
| `primary` | Dark green fill, white content | White fill, dark content |
| `secondary` | Warm fill + gradient border, dark content | Outlined, white border + content |
| `tertiary` | White fill + gradient border, dark content | Ghost (no bg), white content |
| `destructive` | Red fill, white content | Same |
| `special` | Lime-to-emerald gradient fill, dark content | Same |
| `text` | No background, dark text | No background, white text |

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `label` | `String` | | Yes | Button label text |
| `onPressed` | `VoidCallback?` | `null` | No | Tap handler. Pass `null` to disable. |
| `size` | `AuraButtonSize` | `.medium` | No | Controls height, padding, radius, text style |
| `variant` | `AuraButtonVariant` | `.primary` | No | Visual variant |
| `onDark` | `bool` | `false` | No | Set `true` on dark/inverse surfaces |
| `leftIcon` | `IconData?` | `null` | No | Icon before the label |
| `rightIcon` | `IconData?` | `null` | No | Icon after the label |
| `isLoading` | `bool` | `false` | No | Replaces label with spinner (large/medium only) |
| `semanticLabel` | `String?` | `null` | No | Screen reader label; falls back to `label` |
| `fullWidth` | `bool` | `false` | No | Stretches to fill parent width |

## Design Tokens (Internals)

### Color Resolution by Variant

Colors resolve per-variant using `WidgetStateProperty`. Disabled state uses shared tokens across most variants.

| Variant | Surface | Background | Foreground |
|---------|---------|------------|------------|
| primary | light | `interactivePrimaryDefault` #042914 | `interactivePrimaryOnDefault` #FFFFFF |
| primary | dark | `surfaceRaised` #FFFFFF | `textPrimary` #042914 |
| secondary | light | `surfaceSecondary` #E7DEBD | `textPrimary` #042914 |
| secondary | dark | transparent | `textInverse` #FFFFFF |
| tertiary | light | `surfaceRaised` #FFFFFF | `textPrimary` #042914 |
| tertiary | dark | transparent | `textInverse` #FFFFFF |
| destructive | both | `interactiveDangerDefault` #D40404 | `interactiveDangerOnDefault` #FFFFFF |
| special | both | `AuraGradients.special` (lime500 #E8FB10 to emerald500 #19F578) | `textPrimary` #042914 |
| text | light | transparent | `textPrimary` #042914 |
| text | dark | transparent | `textInverse` #FFFFFF |

**Disabled (shared):** bg `surfaceDisabled` #EBE9E1, fg `textOnDisabled` #B4B2AC.
**Disabled (on dark):** bg `stateDisabledDarkBg` 10% white, fg `stateDisabledDarkFg` 40% white.
**Disabled (destructive):** bg `interactiveDangerDisabled` #D4D2CB, fg `interactiveDangerOnDisabled` #B4B2AC.

### State Overlays

| Surface Context | Hover | Pressed |
|-----------------|-------|---------|
| Light fills | `stateHoverLight` 8% #042914 | `statePressedLight` 12% #042914 |
| Dark fills / on-dark | `stateHoverDark` 10% white | `statePressedDark` 20% white |
| Special gradient | `stateHoverSpecial` 5% black | `statePressedSpecial` 10% black |

### Typography

| Size | Token | Font | Weight | Size | Line Height | Letter Spacing |
|------|-------|------|--------|------|-------------|----------------|
| large/medium | `AuraTextStyles.labelLg` | Inter | 500 | 16 px | 130% | -0.176 px |
| small | `AuraTextStyles.labelButtonSm` | Inter | 600 | 13 px | 120% | -0.13 px |

### Spacing

| Token | Value | Usage |
|-------|-------|-------|
| `AuraSpacing.heightLg` | 56 px | Large button height |
| `AuraSpacing.heightMd` | 48 px | Medium button height |
| `AuraSpacing.heightSm` | 36 px | Small button height |
| `AuraSpacing.radiusFull` | 100 px | Large/small pill radius |
| `AuraSpacing.radiusXxl` | 32 px | Medium radius |
| `AuraSpacing.space32` | 32 px | Large horizontal padding |
| `AuraSpacing.space16` | 16 px | Large vertical padding, medium horizontal padding |
| `AuraSpacing.space12` | 12 px | Small horizontal padding |
| `AuraSpacing.space8` | 8 px | Medium/small vertical padding |
| `AuraSpacing.iconSm` | 16 px | Icon size (large/medium), spinner size |
| `AuraSpacing.iconXs` | 12 px | Icon size (small) |
| `AuraSpacing.gapIconText` | 6 px | Gap between icon and label |
| `AuraSpacing.borderWidthDefault` | 1 px | Gradient border stroke |
| `AuraSpacing.strokeSpinner` | 2 px | Loading spinner stroke width |

## Widget Tree

```
Semantics (button: true, enabled, label: semanticLabel ?? label)
 └─ [variant switch]
     ├─ primary/destructive/special: ElevatedButton
     ├─ secondary/tertiary (light): AuraGradientBorder → ElevatedButton
     ├─ secondary (dark): OutlinedButton
     └─ tertiary/text (dark), text (light): TextButton
         └─ _buildChild()
             ├─ [if isLoading] SizedBox → CircularProgressIndicator
             └─ [else] Row (mainAxisSize: min | max if fullWidth)
                 ├─ [if leftIcon] Icon + SizedBox(6px)
                 ├─ Text(label) [small: Transform.translate(0,1)]
                 └─ [if rightIcon] SizedBox(6px) + Icon
```

Key details:
- Secondary and tertiary on light surfaces wrap with `AuraGradientBorder`, which insets the inner radius and subtracts 2 px from the height.
- Special variant wraps in `AuraBox(gradient: AuraGradients.special)` when enabled; falls back to a plain `ElevatedButton` when disabled.
- Small buttons apply a 1 px Y-offset to the label and -1 px to icons for optical centering.
- Loading state replaces content with a `CircularProgressIndicator` and disables interaction while keeping enabled colors.

## Usage Examples

### Primary button (default)

```dart
AuraButton(
  label: 'Get Started',
  onPressed: () => navigateToOnboarding(),
)
```

### Secondary button with icon

```dart
AuraButton(
  label: 'Add to Favorites',
  variant: AuraButtonVariant.secondary,
  leftIcon: AuraIcons.favourite,
  onPressed: () => addFavourite(),
)
```

### Small destructive button

```dart
AuraButton(
  label: 'Remove',
  variant: AuraButtonVariant.destructive,
  size: AuraButtonSize.small,
  leftIcon: AuraIcons.delete,
  onPressed: () => confirmDelete(),
)
```

### Full-width primary on dark surface

```dart
Container(
  color: AuraColors.surfaceInverse,
  padding: EdgeInsets.all(AuraSpacing.space16),
  child: AuraButton(
    label: 'Continue',
    onDark: true,
    fullWidth: true,
    onPressed: () => proceed(),
  ),
)
```

### Loading state

```dart
AuraButton(
  label: 'Submitting',
  isLoading: true,
  onPressed: () {},
)
```

### Special variant (promotional CTA)

```dart
AuraButton(
  label: 'Claim Reward',
  variant: AuraButtonVariant.special,
  size: AuraButtonSize.large,
  rightIcon: AuraIcons.forward,
  onPressed: () => claimReward(),
)
```

## Accessibility

- Wraps content in `Semantics(button: true, enabled: ..., excludeSemantics: true)`.
- `semanticLabel` falls back to `label`. When loading, the label announces as "Loading".
- Disabled state is communicated via `enabled: false` on the Semantics node.
- Small buttons (36 px) are below the 48 px minimum touch target on the vertical axis. Use `AuraButtonSize.medium` or larger when possible.
- Loading spinner replaces text, providing a visual change beyond color alone.

## Do / Don't

| Do | Don't |
|----|-------|
| Use `primary` for the main action on a screen | Place two `primary` buttons side by side |
| Set `onDark: true` on dark/inverse surfaces | Rely on `onDark` for app-wide theming (use `AuraColorScheme`) |
| Use `isLoading` to show async progress | Use `isLoading` on `small` buttons (assertion will fail) |
| Use `secondary` or `tertiary` for supporting actions | Use `text` variant for important actions |
| Provide `semanticLabel` when `label` is ambiguous | Wrap in `IgnorePointer` to disable (pass `onPressed: null`) |
| Use `fullWidth: true` in forms and bottom CTAs | Hardcode `SizedBox(width: double.infinity)` around the button |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraLink` | Inline text links in paragraphs |
| `AuraIconButton` | Icon-only tappable actions without a label |
| `AuraChip` | Selectable filter or tag elements |
| `AuraTag` | Non-interactive status labels or badges |
| `AuraBottomBar` | Fixed action bar at the bottom of a screen |

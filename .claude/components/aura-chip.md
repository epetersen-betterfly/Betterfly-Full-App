# AuraChip

Compact interactive pill for filters, tags, and selections. Three variants cover toggleable selection (filter), removable tags (input), and one-shot tappable suggestions.

**Do not use for:** primary actions (use `AuraButton`), navigation links (use `AuraLink`), non-interactive status labels (use `AuraTag`), or toggles with on/off semantics (use `AuraSwitch`).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Enum: `AuraChipVariant`

| Value | Description | Use Case |
|-------|-------------|----------|
| `filter` | Toggleable selection with optional checkmark | Filter bars, category selectors, multi-select controls |
| `input` | Removable tag with close icon | Selected items in multi-select fields, email recipients |
| `suggestion` | One-shot tappable, no persistent selection | Search suggestions, quick actions, recommendations |

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `label` | `String` | | Yes | The visible chip text |
| `variant` | `AuraChipVariant` | `.filter` | No | Controls layout, icons, and tap behavior |
| `selected` | `bool` | `false` | No | Whether the chip is active (filter variant only) |
| `onTap` | `VoidCallback?` | `null` | No | Tap handler for filter and suggestion variants |
| `onRemove` | `VoidCallback?` | `null` | No | Remove handler for input variant |
| `icon` | `IconData?` | `null` | No | Optional leading icon before label |
| `avatar` | `Widget?` | `null` | No | Optional leading avatar widget (e.g. `AuraAvatar`) |
| `onDark` | `bool` | `false` | No | Set `true` on dark surfaces for correct color mapping |
| `semanticLabel` | `String?` | `null` | No | Screen reader label; falls back to `label` |

Disabled state is derived: when both `onTap` and `onRemove` are `null`, the chip renders as disabled.

## Design Tokens (Internals)

### Color Resolution

Colors resolve through private getters based on variant, selection state, disabled state, and surface mode.

**Background:**

| Condition | Token | Hex |
|-----------|-------|-----|
| Filter selected, light | `AuraColors.interactivePrimaryDefault` | #042914 |
| Unselected / input / suggestion, light | `AuraColors.surfaceRaised` | #FFFFFF |
| Filter selected, dark | `AuraColors.stateHoverDark` | 10% white |
| Input / suggestion, dark | `AuraColors.alphaWhite10` | 10% white |
| Filter unselected, dark | `Colors.transparent` | transparent |
| Disabled, light | `AuraColors.surfaceDisabled` | #EBE9E1 |
| Disabled, dark | `AuraColors.stateDisabledDarkBg` | 10% white |

**Text and icon colors** follow the same pattern. Active (selected filter) on light uses `interactivePrimaryOnDefault` (#FFFFFF). Enabled light uses `textSecondary` / `iconSecondary` (#737168). Enabled dark uses `textInverse` / `iconInverse` (#FFFFFF). Disabled light uses `textDisabled` / `iconDisabled` (#B4B2AC). Disabled dark uses `stateDisabledDarkFg` (40% white).

**Border:**

| Condition | Token | Hex |
|-----------|-------|-----|
| Filter selected, light | `AuraColors.interactivePrimaryDefault` | #042914 |
| Unselected / input / suggestion, light | `AuraColors.borderDefault` | #D4D2CB |
| Filter selected, dark | `AuraColors.interactivePrimaryDefault` | #042914 |
| Filter unselected / suggestion, dark | `AuraColors.alphaWhite20` | 20% white |
| Input, dark | `null` (no border) | n/a |
| Disabled, light | `AuraColors.borderDisabled` | #DFDED8 |
| Disabled filter/suggestion, dark | `AuraColors.stateDisabledDarkBorder` | 20% white |

### Typography

| Token | Font | Weight | Size | Line Height | Letter Spacing |
|-------|------|--------|------|-------------|----------------|
| `AuraTextStyles.labelMd` | Inter | 500 (medium) | 14 px | 100% | -0.14 px |

The label style is the same for all variants and selection states; only color changes.

### Spacing Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `AuraSpacing.space40` | 40 px | Fixed chip height |
| `AuraSpacing.space24` | 24 px | Avatar width and height |
| `AuraSpacing.space16` | 16 px | Horizontal padding inside the pill |
| `AuraSpacing.space4` | 4 px | Gap between icon/avatar/checkmark and label |
| `AuraSpacing.iconXs` | 12 px | Checkmark, close icon, and leading icon size |
| `AuraSpacing.radiusFull` | 100 px | Pill border radius |
| `AuraSpacing.borderWidthDefault` | 1 px | Solid border width |

### Motion Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `AuraMotion.durationFast` | | `AnimatedContainer` duration for state transitions |
| `AuraMotion.easeInOut` | | Animation curve |

### Gradient Border

Non-selected, enabled chips on light surfaces use `AuraGradientBorder` instead of a solid `Border.all`. The component computes an inner radius via `AuraGradientBorder.computeInnerRadius` and wraps the `AnimatedContainer` in the gradient primitive.

## Widget Tree

```
Semantics (button: true, selected: ..., enabled: ..., label: semanticLabel ?? label)
 └─ Material (transparency)
     └─ InkWell (onTap: effectiveOnTap)
         └─ [AuraGradientBorder]  ← only if light, unselected, enabled
             └─ AnimatedContainer (height: 40, padding: horizontal 16, pill radius)
                 └─ Row (mainAxisSize: min)
                     ├─ [if filter+selected] Icon (check, iconXs, _iconColor)
                     ├─ [if filter+selected] SizedBox(4)
                     ├─ [if avatar] SizedBox(24×24) → avatar
                     ├─ [if avatar] SizedBox(4)
                     ├─ [else if icon] Icon (icon, iconXs, _iconColor)
                     ├─ [else if icon] SizedBox(4)
                     ├─ Flexible → Text (label, _labelStyle, ellipsis)
                     ├─ [if input] SizedBox(4)
                     └─ [if input] Icon (AuraIcons.close, iconXs, _iconColor)
```

Key details:
- `Row` uses `MainAxisSize.min`, so the chip only takes the width it needs.
- Label is wrapped in `Flexible` for safe truncation.
- Avatar and icon are mutually exclusive; avatar takes priority.
- Input variant shows the close icon but does not use a separate tap target. The outer `InkWell` routes to `onRemove ?? onTap`.
- `Material(transparency)` is required for `InkWell` ripple rendering.

## Usage Examples

### Filter chip (unselected)

```dart
AuraChip(
  label: 'Wellness',
  variant: AuraChipVariant.filter,
  onTap: () => toggleFilter('wellness'),
)
```

### Filter chip (selected)

```dart
AuraChip(
  label: 'Wellness',
  variant: AuraChipVariant.filter,
  selected: true,
  onTap: () => toggleFilter('wellness'),
)
```

### Input chip (removable tag)

```dart
AuraChip(
  label: 'john@example.com',
  variant: AuraChipVariant.input,
  onRemove: () => removeRecipient('john@example.com'),
)
```

### Suggestion chip

```dart
AuraChip(
  label: 'Try meditation',
  variant: AuraChipVariant.suggestion,
  onTap: () => applySuggestion('meditation'),
)
```

### With leading icon

```dart
AuraChip(
  label: 'Running',
  icon: AuraIcons.activity,
  onTap: () => selectCategory('running'),
)
```

### With avatar

```dart
AuraChip(
  label: 'Maria',
  variant: AuraChipVariant.input,
  avatar: AuraAvatar(imageUrl: mariaUrl, size: AuraAvatarSize.xs),
  onRemove: () => removeParticipant('maria'),
)
```

### On a dark surface

```dart
Container(
  color: AuraColors.surfaceInverse,
  padding: EdgeInsets.all(AuraSpacing.space16),
  child: AuraChip(
    label: 'Mindfulness',
    onDark: true,
    onTap: () => toggleFilter('mindfulness'),
  ),
)
```

### Disabled chip

```dart
const AuraChip(
  label: 'Unavailable',
  // onTap and onRemove both null renders disabled state
)
```

## Accessibility

- Wraps content in `Semantics(button: true, selected: ..., enabled: ..., excludeSemantics: true)`.
- `semanticLabel` falls back to `label`. Provide a custom label when context is needed (e.g., `semanticLabel: 'Remove Wellness filter'`).
- Filter variant exposes `selected` state to assistive technology.
- Disabled state is communicated via `enabled: false` on the Semantics node.
- Chip height is 40 px, which is below the 48 px minimum touch target. The `InkWell` splash extends to fill available space, but consider adding vertical padding in tight layouts.

## Do / Don't

| Do | Don't |
|----|-------|
| Use filter variant for multi-select category bars | Use chips as primary call-to-action buttons |
| Use input variant for removable tags in form fields | Mix variant types in the same chip group |
| Set `onDark: true` on dark surfaces | Rely on `onDark` for app-wide theme switching |
| Provide `semanticLabel` for ambiguous labels | Omit accessibility context on generic text |
| Use `avatar` for people, `icon` for categories | Pass both `avatar` and `icon` (avatar wins silently) |
| Wrap chip groups in `Wrap` for responsive flow | Force chips into a fixed-width `Row` that truncates |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraButton` | Standalone actions, primary/secondary CTAs |
| `AuraTag` | Non-interactive status labels or badges |
| `AuraLink` | Inline text links in paragraphs |
| `AuraSwitch` | Binary on/off toggles |
| `AuraSegmentedControl` | Single-select from a small fixed set |

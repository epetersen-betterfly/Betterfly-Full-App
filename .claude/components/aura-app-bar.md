# AuraAppBar

Top navigation bar with optional back button, centred title, and trailing action widgets. Supports three visual variants: opaque, transparent, and frosted-glass backdrop blur.

**Do not use for:** bottom navigation (use `AuraBottomNav`), tab bars within content (use `AuraSegmentedControl`), or toolbar rows without navigation context.

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Enum: `AuraAppBarVariant`

| Value | Background | Use Case |
|-------|------------|----------|
| `standard` | Opaque surface | Default screens with scrollable content beneath |
| `transparent` | Fully transparent | Hero images, onboarding flows where content scrolls behind |
| `glass` | Frosted backdrop blur | Layered layouts where content is visible behind the bar |

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `title` | `String?` | `null` | No | Title text in the centre. Cannot be used with `center`. |
| `center` | `Widget?` | `null` | No | Custom widget in the centre slot. Cannot be used with `title`. |
| `onBack` | `VoidCallback?` | `null` | No | Tap handler for back button. When non-null, shows an `AuraBackButton`. |
| `leading` | `Widget?` | `null` | No | Custom leading widget. Overrides the default back button when set. |
| `actions` | `List<Widget>` | `const []` | No | Trailing action widgets displayed on the right side. |
| `variant` | `AuraAppBarVariant` | `.standard` | No | Visual variant controlling background treatment. |
| `onDark` | `bool` | `false` | No | Set `true` on dark or inverse surfaces for correct color resolution. |
| `blurActions` | `bool` | `false` | No | Whether to apply backdrop blur behind leading/trailing icon containers. |
| `semanticLabel` | `String?` | `null` | No | Screen reader label. Falls back to `title`, then `'App bar'`. |

## Design Tokens (Internals)

### Background Color Resolution

The `_backgroundColor` getter resolves per variant and `onDark`:

| Condition | Token | Base Scale | Hex |
|-----------|-------|------------|-----|
| Standard, light | `AuraColors.surfaceDefault` | neutral100 | #F7F5EB |
| Standard, dark | `AuraColors.surfaceInverse` | green950 | #042914 |
| Transparent | `Colors.transparent` | n/a | transparent |
| Glass | `Colors.transparent` | n/a | transparent (blur handled by `AuraGlassMorphism`) |

### Title Color Resolution

| Condition | Token | Base Scale | Hex |
|-----------|-------|------------|-----|
| Light surface | `AuraColors.textPrimary` | green950 | #042914 |
| Dark surface | `AuraColors.textInverse` | white | #FFFFFF |

### Typography

| Token | Font | Weight | Size | Line Height | Letter Spacing |
|-------|------|--------|------|-------------|----------------|
| `AuraTextStyles.h2` | Inter | 600 (semi-bold) | 20 px | 130% | -0.20 px |

The component applies `AuraTextStyles.h2` and overrides its color with the resolved title color.

### Spacing Tokens

| Token | Value | Usage in Component |
|-------|-------|--------------------|
| `AuraSpacing.heightLg` | 56 px (14 x 4 du) | Total bar height |
| `AuraSpacing.heightMd` | 48 px (12 x 4 du) | Fixed width for leading and trailing columns |
| `AuraSpacing.space16` | 16 px | Horizontal padding on both sides |

### Opacity

| Token | Value | Usage in Component |
|-------|-------|--------------------|
| `AuraOpacity.frosted` | 0.95 | Applied to leading and trailing widgets via `Opacity` wrapper |

## Widget Tree

```
Semantics (label: semanticLabel ?? title ?? 'App bar', container: true)
 ├─ [standard/transparent] Container (heightLg, _backgroundColor, horizontal space16)
 │   └─ Row
 │       ├─ SizedBox(width: heightMd)
 │       │   └─ [if leading or onBack] Opacity(frosted) -> Align(centerLeft) -> leading/AuraBackButton
 │       ├─ Expanded -> Center -> title Text(h2, _titleColor) | center widget | SizedBox.shrink
 │       └─ SizedBox(width: heightMd) [single action] / trailing Row [multiple actions]
 │           └─ [if actions] Opacity(frosted) -> Row(min) -> ...actions
 └─ [glass] AuraGlassMorphism (heightLg, horizontal space16)
     └─ (same Row structure as above)
```

Key details:
- When `actions.length > 1`, the trailing area grows dynamically and the leading column uses a fixed `heightMd` width. The centre remains balanced via `Expanded`.
- When `actions.length <= 1`, both leading and trailing columns are fixed at `heightMd` width, keeping the title perfectly centred.
- The glass variant delegates background rendering entirely to `AuraGlassMorphism`.

## Usage Examples

### Sub-page with back button

```dart
AuraAppBar(
  title: 'Settings',
  onBack: () => Navigator.of(context).pop(),
)
```

### Glass variant with actions

```dart
AuraAppBar(
  title: 'Profile',
  variant: AuraAppBarVariant.glass,
  onBack: () => Navigator.of(context).pop(),
  actions: [
    AuraIconButton(
      icon: AuraIcons.settings,
      onPressed: () {},
      semanticLabel: 'Settings',
    ),
  ],
)
```

### Transparent variant for hero screens

```dart
AuraAppBar(
  title: 'Welcome',
  variant: AuraAppBarVariant.transparent,
  onBack: () => Navigator.of(context).pop(),
  onDark: true,
)
```

### Custom leading widget (avatar)

```dart
AuraAppBar(
  title: 'Home',
  leading: AuraAvatar(initials: 'SH', semanticLabel: 'Profile'),
  actions: [
    AuraIconButton(
      icon: AuraIcons.notification,
      onPressed: () {},
      semanticLabel: 'Notifications',
    ),
  ],
)
```

### Custom centre widget

```dart
AuraAppBar(
  center: MyRewardPill(),
  leading: AuraAvatar(initials: 'AB', semanticLabel: 'Profile'),
  actions: [
    AuraIconButton(
      icon: AuraIcons.notification,
      onPressed: () {},
      semanticLabel: 'Notifications',
    ),
  ],
)
```

### On a dark surface

```dart
Container(
  color: AuraColors.surfaceInverse,
  child: AuraAppBar(
    title: 'Dark Screen',
    onDark: true,
    onBack: () => Navigator.of(context).pop(),
  ),
)
```

## Accessibility

- Wraps the entire bar in `Semantics(label: ..., container: true, excludeSemantics: false)`.
- `semanticLabel` falls back to `title`, then to the literal string `'App bar'`. Provide a custom label when title is absent or ambiguous.
- Child widgets (`AuraBackButton`, `AuraIconButton`) carry their own semantic labels and are not excluded by the parent `Semantics` node.
- Focus order follows visual order: leading, centre, trailing actions.
- Touch target sizing is delegated to child components (back button and action icon buttons each meet the 48 px minimum).

## Do / Don't

| Do | Don't |
|----|-------|
| Use `variant: .glass` when content scrolls behind the bar | Use `variant: .standard` over images (content will be hidden) |
| Set `onDark: true` when placed on dark or inverse surfaces | Forget `onDark` on dark backgrounds (title becomes invisible) |
| Pass `onBack` for sub-pages to get a standard back button | Manually add a back icon to `leading` (use `onBack` instead) |
| Use `center` for non-text centre content (search fields, pills) | Set both `title` and `center` (triggers an assertion error) |
| Provide `semanticLabel` when neither `title` nor `center` conveys meaning | Omit accessibility context on navigation bars |
| Keep `actions` to 1-3 widgets for balanced layout | Overload the trailing area with many actions |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraBackButton` | Standalone overlay back button without a full app bar |
| `AuraIconButton` | Individual action icons placed inside `actions` |
| `AuraGlassMorphism` | Custom frosted-glass containers (the glass variant uses this internally) |
| `AuraBottomNav` | Primary bottom navigation bar |
| `AuraAvatar` | Profile indicator commonly placed in the `leading` slot |

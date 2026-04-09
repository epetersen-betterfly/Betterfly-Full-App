# AuraLink

Inline tappable text element for body copy, where color differentiates it from surrounding text. Use for inline paragraph links, footer links, helper-text links, and compact navigation text.

**Do not use for:** primary actions (use `AuraButton`), standalone icon taps (use `AuraIconButton`), or non-interactive labels (use `AuraTag`).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Enum: `AuraLinkSize`

| Value | Font Size | Use Case |
|-------|-----------|----------|
| `regular` | 16 px | Inline body links, standard navigation |
| `small` | 14 px | Footer links, helper text, compact nav |

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `text` | `String` | | Yes | The visible link text |
| `onTap` | `VoidCallback?` | `null` | No | Tap handler. Pass `null` to render disabled. |
| `size` | `AuraLinkSize` | `.regular` | No | Controls font size |
| `icon` | `IconData?` | `null` | No | Leading icon before text |
| `trailingIcon` | `IconData?` | `null` | No | Trailing icon after text |
| `onDark` | `bool` | `false` | No | Set `true` on dark surfaces for correct disabled color |
| `semanticLabel` | `String?` | `null` | No | Screen reader label; falls back to `text` |

## Design Tokens (Internals)

### Color Resolution

The component resolves color via a private `_color` getter:

| Condition | Token | Base Scale | Hex |
|-----------|-------|------------|-----|
| Enabled (light or dark) | `AuraColors.textLink` | green800 | #0A6933 |
| Disabled, light surface | `AuraColors.textDisabled` | neutral500 | #B4B2AC |
| Disabled, dark surface | `AuraColors.stateDisabledDarkFg` | alphaWhite40 | 40% white |

The resolved color is applied to both text and icons.

### Typography Resolution

The component picks a base `TextStyle` via `_textStyle`, then overrides color and removes underline decoration:

| Size | Token | Font | Weight | Size | Line Height | Letter Spacing |
|------|-------|------|--------|------|-------------|----------------|
| Regular | `AuraTextStyles.linkRegular` | Inter | 400 | 16 px | 140% | -0.16 px |
| Small | `AuraTextStyles.linkSmall` | Inter | 400 | 14 px | 140% | -0.14 px |

Note: base tokens define `TextDecoration.underline`, but the component applies `TextDecoration.none` at render time. Links display without underline.

### Spacing Tokens

| Token | Value | Usage in Component |
|-------|-------|--------------------|
| `AuraSpacing.iconSm` | 16 px | Both leading and trailing icon size |
| `AuraSpacing.gapIconText` | 6 px | `SizedBox` gap between icon and text |

## Widget Tree

```
Semantics (link: true, enabled: !disabled, label: semanticLabel ?? text)
 └─ Material (transparency)
     └─ InkWell (onTap or null)
         └─ Row (mainAxisSize: min)
             ├─ [if icon] Padding(top:1) → Icon (iconSm, _color)
             ├─ [if icon] SizedBox(gapIconText)
             ├─ Flexible → Text (text, _textStyle)
             ├─ [if trailingIcon] SizedBox(gapIconText)
             └─ [if trailingIcon] Icon (iconSm, _color)
```

Key details:
- `Row` uses `MainAxisSize.min`, so the link only takes the width it needs.
- Text is wrapped in `Flexible` to allow truncation when space is constrained.
- Leading icon has 1 px top padding for optical alignment with text baseline.
- `Material(transparency)` is required for `InkWell` ripple to render without a background.

## Usage Examples

### Basic link

```dart
AuraLink(
  text: 'Learn more',
  onTap: () => openUrl(),
)
```

### Small link (footer/helper context)

```dart
AuraLink(
  text: 'Privacy policy',
  size: AuraLinkSize.small,
  onTap: () => openPrivacyPolicy(),
)
```

### With leading icon

```dart
AuraLink(
  text: 'Help center',
  icon: AuraIcons.info,
  onTap: () => navigateToHelp(),
)
```

### External link with trailing icon

```dart
AuraLink(
  text: 'View documentation',
  trailingIcon: AuraIcons.externalLink,
  onTap: () => launchExternalUrl(),
)
```

### On a dark surface

```dart
Container(
  color: AuraColors.surfaceInverse,
  padding: EdgeInsets.all(AuraSpacing.space16),
  child: AuraLink(
    text: 'Contact support',
    onDark: true,
    onTap: () => openSupport(),
  ),
)
```

### Disabled link

```dart
const AuraLink(
  text: 'Currently unavailable',
  onTap: null, // renders in disabled color
)
```

## Accessibility

- Wraps content in `Semantics(link: true, enabled: ..., excludeSemantics: true)`.
- `semanticLabel` falls back to `text`. Provide a custom label when visible text is ambiguous (e.g., "Learn more" should get `semanticLabel: 'Learn more about our privacy policy'`).
- Disabled state is communicated to assistive tech via `enabled: false` on the Semantics node.
- Touch target size depends on text length. Short links may fall below the 48 px minimum. Wrap in padding or use a `ConstrainedBox` if needed.

## Do / Don't

| Do | Don't |
|----|-------|
| Use for inline text links in paragraphs | Use as a primary call-to-action (use `AuraButton`) |
| Set `onDark: true` on dark surfaces | Rely on `onDark` for theme switching (use `AuraColorScheme`) |
| Provide `semanticLabel` for generic text ("Learn more", "Click here") | Omit accessibility context on ambiguous links |
| Use `trailingIcon: AuraIcons.externalLink` for off-app navigation | Add icons purely for decoration |
| Pass `onTap: null` to disable | Wrap in `IgnorePointer` or `AbsorbPointer` to disable |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraButton` | Standalone actions, primary/secondary CTAs |
| `AuraIconButton` | Icon-only tappable actions |
| `AuraTag` | Non-interactive labels or badges |
| `AuraListItem` | Tappable rows in lists (may contain links internally) |

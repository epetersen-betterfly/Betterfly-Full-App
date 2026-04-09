# AuraBanner

Full-width persistent notification bar for system-level messages. Four status variants (info, success, warning, error) auto-resolve icons, background colors, and border colors from Aura status tokens. Supports an optional bold title, a trailing action widget, and a dismiss button.

**Do not use for:** inline validation messages (use `AuraTextField` error state), transient toast notifications, or promotional cards (use `AuraCard`).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Enum: `AuraBannerVariant`

| Value | Default Icon | Use Case |
|-------|-------------|----------|
| `info` | `AuraIcons.infoFilled` | Tips, announcements, non-critical updates |
| `success` | `AuraIcons.successFilled` | Confirmation messages, completed actions |
| `warning` | `AuraIcons.warningFilled` | Degraded service, upcoming expirations |
| `error` | `AuraIcons.errorFilled` | System errors, connectivity issues |

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `variant` | `AuraBannerVariant` | `.info` | No | Status variant controlling color and default icon |
| `title` | `String?` | `null` | No | Bold title displayed above the message |
| `message` | `String` | | Yes | The banner message text |
| `icon` | `IconData?` | `null` | No | Leading icon override. When `null`, a default icon is chosen from the variant. |
| `action` | `Widget?` | `null` | No | Trailing action widget (e.g. a link or button) |
| `onDismiss` | `VoidCallback?` | `null` | No | Tap handler for the dismiss button. When `null`, no dismiss button is shown. |
| `onDark` | `bool` | `false` | No | Set `true` on dark surfaces for correct background, border, and text colors |
| `semanticLabel` | `String?` | `null` | No | Screen reader label. Falls back to `title. message` or just `message`. |

## Design Tokens (Internals)

### Background Color

| Condition | Token | Resolved Value |
|-----------|-------|---------------|
| Light surface | `AuraColors.surfaceRaised` | #FFFFFF (white) |
| Dark surface | `AuraColors.alphaWhite8` | 8% white overlay |

### Border Color

| Condition | Token | Resolved Value |
|-----------|-------|---------------|
| Light surface | `AuraColors.alphaBlack5` | 5% black overlay |
| Dark surface | `AuraColors.alphaWhite20` | 20% white overlay |

Border is applied only to the bottom edge via `Border(bottom: ...)` with `AuraSpacing.borderWidthDefault` (1 px).

### Text Color

| Condition | Token | Resolved Value |
|-----------|-------|---------------|
| Light surface | `AuraColors.textPrimary` | #042914 (green950) |
| Dark surface | `AuraColors.textInverse` | #FFFFFF (white) |

The resolved text color applies to both title and message text, and to the dismiss icon.

### Icon Color (per variant)

| Variant | Token | Hex |
|---------|-------|-----|
| `info` | `AuraColors.statusInfoStrong` | #00AFA2 (teal700) |
| `success` | `AuraColors.statusSuccessStrong` | #079F49 (emerald700) |
| `warning` (light) | `AuraColors.statusWarningStrong` | #B46B00 (amber700) |
| `warning` (dark) | `AuraColors.statusWarningDefault` | #FFA726 (amber500) |
| `error` | `AuraColors.statusErrorDefault` | #FB1010 (red500) |

### Typography

| Element | Token | Font | Weight | Size | Line Height | Letter Spacing |
|---------|-------|------|--------|------|-------------|----------------|
| Title | `AuraTextStyles.labelMdStrong` | Inter | 600 | 14 px | 120% | -0.154 px |
| Message | `AuraTextStyles.paragraphSmall` | Inter | 400 | 14 px | 140% | -0.14 px |

Both styles have their color overridden to the resolved `_textColor`.

### Spacing

| Token | Value | Usage |
|-------|-------|-------|
| `AuraSpacing.space16` | 16 px | Left padding; right padding (when no dismiss button) |
| `AuraSpacing.space12` | 12 px | Top and bottom padding; icon-to-text gap; gap before action |
| `AuraSpacing.space4` | 4 px | Right padding (when dismiss button present); title-to-message gap |
| `AuraSpacing.space8` | 8 px | Gap before dismiss button |
| `AuraSpacing.space48` | 48 px | Dismiss button touch target (width and height) |
| `AuraSpacing.iconSm` | 16 px | Leading icon size; dismiss icon size |
| `AuraSpacing.borderWidthDefault` | 1 px | Bottom border stroke width |

## Widget Tree

```
Semantics (label, container: true, liveRegion: true)
 └─ Container (full width, padding, bottom border decoration)
     └─ Row (crossAxisAlignment: center)
         ├─ ExcludeSemantics → Icon (icon ?? _defaultIcon, iconSm, _iconColor)
         ├─ SizedBox(space12)
         ├─ Expanded → ExcludeSemantics → _buildTextContent()
         │   ├─ [if title] Column (crossAxisStart, mainAxisSize: min)
         │   │   ├─ Text (title, labelMdStrong + _textColor)
         │   │   ├─ SizedBox(space4)
         │   │   └─ Text (message, paragraphSmall + _textColor)
         │   └─ [else] Text (message, paragraphSmall + _textColor)
         ├─ [if action] SizedBox(space12) + action
         └─ [if onDismiss] SizedBox(space8) + Semantics(button)
             └─ Material(transparency) → InkWell(CircleBorder)
                 └─ SizedBox(48x48) → Center → Icon(close, iconSm, _textColor)
```

Key details:
- `Container` is full-width (`double.infinity`) so the banner stretches edge to edge.
- Right padding shrinks from 16 px to 4 px when dismiss is present, because the 48 px touch target provides its own visual margin.
- `liveRegion: true` on the Semantics node causes screen readers to announce the banner automatically when it appears.

## Usage Examples

### Basic info banner

```dart
AuraBanner(
  message: 'Your profile has been updated successfully.',
)
```

### Warning with title

```dart
AuraBanner(
  variant: AuraBannerVariant.warning,
  title: 'Subscription expiring',
  message: 'Your subscription expires in 3 days.',
)
```

### Dismissible error banner

```dart
AuraBanner(
  variant: AuraBannerVariant.error,
  message: 'Unable to connect to the server. Please try again.',
  onDismiss: () => setState(() => _showBanner = false),
)
```

### With a trailing action

```dart
AuraBanner(
  variant: AuraBannerVariant.info,
  message: 'A new version is available.',
  action: AuraLink(
    text: 'Update now',
    onTap: () => launchUpdate(),
  ),
)
```

### Custom icon override

```dart
AuraBanner(
  variant: AuraBannerVariant.success,
  icon: AuraIcons.gift,
  message: 'You earned a reward!',
)
```

### On a dark surface

```dart
Container(
  color: AuraColors.surfaceInverse,
  child: AuraBanner(
    variant: AuraBannerVariant.info,
    message: 'Syncing your data in the background.',
    onDark: true,
  ),
)
```

## Accessibility

- Wraps content in `Semantics(container: true, liveRegion: true)`, so screen readers announce the banner when it enters the tree.
- `semanticLabel` falls back to `"$title. $message"` when a title is present, or just `message` otherwise. Provide a custom label when the message alone is insufficient context.
- Icon and text content are wrapped in `ExcludeSemantics` to prevent double-reading; the outer Semantics label covers the full content.
- Dismiss button has its own `Semantics(button: true, label: 'Dismiss banner')` with a 48x48 px touch target, meeting the minimum tap area requirement.
- Each variant uses a distinct default icon, so meaning is never conveyed by color alone.

## Do / Don't

| Do | Don't |
|----|-------|
| Use for persistent, system-level notifications at the top of a view | Use for transient feedback (use a snackbar or toast instead) |
| Set `onDark: true` when placing on dark surfaces | Rely on color alone to distinguish variants (icons handle this) |
| Provide `semanticLabel` when the message text is generic | Nest interactive widgets inside `action` without their own accessibility labels |
| Use `onDismiss` so users can clear non-critical banners | Leave error banners permanently visible with no way to resolve or dismiss them |
| Keep messages concise, one to two sentences | Use banners for long-form content or marketing copy |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraButton` | Standalone call-to-action buttons (not inline banner actions) |
| `AuraLink` | Inline tappable text, suitable as a banner `action` child |
| `AuraTag` | Non-interactive status badges or labels |
| `AuraAlert` | Contextual inline alerts with richer layouts (if available) |
| `AuraCard` | Promotional or content containers with visual emphasis |

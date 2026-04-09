# AuraAlert

Inline status banner for communicating success, warning, error, or informational messages. Each variant automatically resolves its background, border, icon, and text colors from Aura status tokens.

**Do not use for:** toast/snackbar notifications (use `AuraToast`), empty state illustrations, or inline validation on form fields (use field-level error states).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Enum: `AuraAlertVariant`

| Value | Color Group | Use Case |
|-------|-------------|----------|
| `success` | Emerald (green) | Confirmation messages, completed actions, saved states |
| `warning` | Amber | Degraded service notices, upcoming expirations, soft limits |
| `error` | Red | Validation errors, failed operations, permission denials |
| `info` | Teal (lime) | Tips, announcements, non-critical updates |

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `variant` | `AuraAlertVariant` | | Yes | Status variant controlling color and default icon |
| `title` | `String` | | Yes | Bold title text at the top of the alert |
| `description` | `String?` | `null` | No | Body text displayed below the title |
| `icon` | `IconData?` | `null` | No | Leading icon override. When `null`, a default icon is chosen per variant. |
| `onDismiss` | `VoidCallback?` | `null` | No | Tap handler for the close button. When `null`, no close button is shown. |
| `onDark` | `bool` | `false` | No | Set `true` on dark surfaces for correct background, border, and text colors |
| `semanticLabel` | `String?` | `null` | No | Screen reader label; falls back to `title` |

## Design Tokens (Internals)

### Background and Border

| Condition | Token | Resolved Value |
|-----------|-------|----------------|
| Light background | `AuraColors.alphaBlack5` | 5% black (`#0D000000`) |
| Dark background | `AuraColors.alphaWhite8` | 8% white (`#14FFFFFF`) |
| Light border | `AuraColors.green950Alpha12` | 12% green950 (`#1F042914`) |
| Dark border | `AuraColors.alphaWhite20` | 20% white (`#33FFFFFF`) |

Border width: `AuraSpacing.borderWidthDefault` = 1.0 px

### Icon Color Resolution (per variant)

| Variant | Light Surface Token | Hex | Dark Surface Token | Hex |
|---------|-------------------|-----|--------------------|-----|
| success | `statusSuccessStrong` (emerald700) | #079F49 | `statusSuccessDefault` (emerald500) | #19F578 |
| warning | `statusWarningStrong` (amber700) | #B46B00 | `statusWarningDefault` (amber500) | #FFA726 |
| error | `statusErrorDefault` (red500) | #FB1010 | `statusErrorDefault` (red500) | #FB1010 |
| info | `statusInfoStrong` (teal700) | #00AFA2 | `statusInfoStrong` (teal700) | #00AFA2 |

### Default Icons (per variant)

| Variant | Token | Font Awesome Icon |
|---------|-------|-------------------|
| success | `AuraIcons.successFilled` | `solidCircleCheck` |
| warning | `AuraIcons.warningFilled` | `triangleExclamation` |
| error | `AuraIcons.errorFilled` | `circleExclamation` |
| info | `AuraIcons.infoFilled` | `circleInfo` |

Dismiss icon: `AuraIcons.close` (`xmark`)

### Text Color

| Condition | Token | Hex |
|-----------|-------|-----|
| Light surface | `AuraColors.textPrimary` (green950) | #042914 |
| Dark surface | `AuraColors.textInverse` (white) | #FFFFFF |

### Typography

| Element | Token | Font | Weight | Size | Line Height | Letter Spacing |
|---------|-------|------|--------|------|-------------|----------------|
| Title | `AuraTextStyles.labelMdStrong` | Inter | 600 | 14 px | 120% | -0.154 px |
| Description | `AuraTextStyles.paragraphSmall` | Inter | 400 | 14 px | 140% | -0.14 px |

### Spacing

| Token | Value | Usage |
|-------|-------|-------|
| `AuraSpacing.space16` | 16 px | Container padding (all sides) |
| `AuraSpacing.space12` | 12 px | Gap between icon and text column |
| `AuraSpacing.space4` | 4 px | Gap between title and description |
| `AuraSpacing.space8` | 8 px | Gap before dismiss button |
| `AuraSpacing.space48` | 48 px | Dismiss button touch target (width and height) |
| `AuraSpacing.radiusLg` | 20 px | Container corner radius |
| `AuraSpacing.iconSm` | 16 px | Icon size (leading and dismiss) |

## Widget Tree

```
Semantics (container, liveRegion, label: semanticLabel ?? title, excludeSemantics)
 └─ AuraBox (color: _backgroundColor, border, borderRadius: radiusLg, padding: space16)
     └─ Row (crossAxisAlignment: center)
         ├─ Icon (icon ?? _defaultIcon, iconSm, _iconColor)
         ├─ SizedBox(width: space12)
         ├─ Expanded
         │   └─ Column (crossAxisAlignment: start, mainAxisSize: min)
         │       ├─ Text (title, labelMdStrong + _textColor)
         │       ├─ [if description] SizedBox(height: space4)
         │       └─ [if description] Text (description, paragraphSmall + _textColor)
         ├─ [if onDismiss] SizedBox(width: space8)
         └─ [if onDismiss] Semantics (button, label: 'Dismiss')
             └─ Material (transparency)
                 └─ InkWell (onTap: onDismiss, CircleBorder)
                     └─ SizedBox (48x48)
                         └─ Center → Icon (close, iconSm, _textColor)
```

Key details:
- `AuraBox` provides the tinted background and border (a design system primitive).
- The text column is wrapped in `Expanded` so the title and description fill available width.
- The dismiss button uses a 48x48 `SizedBox` to meet the minimum touch target, with the 16 px icon centered inside.
- `Row` uses `CrossAxisAlignment.center`, so the icon and dismiss button align vertically with the text block.

## Usage Examples

### Success alert (title only)

```dart
AuraAlert(
  variant: AuraAlertVariant.success,
  title: 'Profile updated',
)
```

### Warning with description

```dart
AuraAlert(
  variant: AuraAlertVariant.warning,
  title: 'Subscription expiring',
  description: 'Your plan expires in 3 days. Renew now to keep your benefits.',
)
```

### Dismissible error

```dart
AuraAlert(
  variant: AuraAlertVariant.error,
  title: 'Payment failed',
  description: 'We could not process your card. Please try again.',
  onDismiss: () => setState(() => _showError = false),
)
```

### Info with custom icon

```dart
AuraAlert(
  variant: AuraAlertVariant.info,
  title: 'New feature available',
  icon: AuraIcons.gift,
)
```

### On a dark surface

```dart
Container(
  color: AuraColors.surfaceInverse,
  padding: EdgeInsets.all(AuraSpacing.space16),
  child: AuraAlert(
    variant: AuraAlertVariant.success,
    title: 'Challenge complete',
    description: 'You earned 50 points.',
    onDark: true,
  ),
)
```

### All variants in a column

```dart
Column(
  spacing: AuraSpacing.space12,
  children: [
    AuraAlert(variant: AuraAlertVariant.success, title: 'Saved'),
    AuraAlert(variant: AuraAlertVariant.warning, title: 'Low balance'),
    AuraAlert(variant: AuraAlertVariant.error, title: 'Connection lost'),
    AuraAlert(variant: AuraAlertVariant.info, title: 'Tip of the day'),
  ],
)
```

## Accessibility

- Wraps content in `Semantics(container: true, liveRegion: true, excludeSemantics: true)`, so screen readers announce the alert when it appears.
- `semanticLabel` falls back to `title`. Provide a custom label when the title alone lacks context (e.g., `semanticLabel: 'Error: payment could not be processed'`).
- The dismiss button has its own `Semantics(button: true, label: 'Dismiss')` node.
- Dismiss touch target is 48x48 px, meeting the minimum tap area requirement.
- Each variant pairs a unique icon shape with its color, so meaning is never conveyed by color alone.

## Do / Don't

| Do | Don't |
|----|-------|
| Use for inline status messages within page content | Use for transient notifications (use `AuraToast` or snackbar) |
| Provide a `description` for alerts that need user action | Cram lengthy instructions into the title |
| Set `onDark: true` when placed on dark surfaces | Rely on `onDark` for app-wide theme switching |
| Use the default variant icons for consistency | Override `icon` purely for decoration |
| Provide `onDismiss` only when the user can meaningfully close the alert | Show a dismiss button on persistent system errors the user cannot resolve |
| Provide `semanticLabel` when the title is ambiguous | Omit accessibility context on critical error alerts |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraToast` | Transient, auto-dismissing feedback (e.g., "Copied to clipboard") |
| `AuraTag` | Static status labels or badges without message body |
| `AuraEmptyState` | Full-area placeholder when content is missing |
| `AuraButton` | Standalone actions, primary/secondary CTAs |
| `AuraBox` | The underlying container primitive used internally by `AuraAlert` |

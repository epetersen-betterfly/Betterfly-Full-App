# AuraToast

Ephemeral feedback message displayed as a floating overlay at the bottom of the screen. All variants share a unified dark surface with shadow elevation. The variant controls the leading icon and its status colour.

**Do not use for:** persistent alerts (use `AuraAlert`), inline validation messages (use form field errors), or blocking confirmations (use a dialog).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Enum: `AuraToastVariant`

| Value | Icon | Icon Color Token | Use Case |
|-------|------|------------------|----------|
| `neutral` | None (unless custom `icon` set) | `AuraColors.iconInverse` | General feedback, action confirmations |
| `success` | `AuraIcons.successFilled` | `AuraColors.statusSuccessDefault` | Save confirmations, completed actions |
| `error` | `AuraIcons.errorFilled` | `AuraColors.statusErrorDefault` | Failed operations, validation errors |
| `warning` | `AuraIcons.warningFilled` | `AuraColors.statusWarningDefault` | Degraded service, soft limits |
| `info` | `AuraIcons.infoFilled` | `AuraColors.statusInfoStrong` | Tips, announcements, non-critical updates |

### AuraToast Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `message` | `String` | | Yes | The toast message text |
| `variant` | `AuraToastVariant` | `.neutral` | No | Controls the leading icon and its colour |
| `icon` | `IconData?` | `null` | No | Leading icon override. Replaces the variant default. |
| `actionLabel` | `String?` | `null` | No | Trailing action text (e.g. "Undo") |
| `onAction` | `VoidCallback?` | `null` | No | Called when the action label is tapped |
| `semanticLabel` | `String?` | `null` | No | Screen reader label; falls back to `message` |

### AuraToastManager

Static helper that manages a single toast at a time. Showing a new toast automatically dismisses the previous one.

| Method | Description |
|--------|-------------|
| `show(context, {message, variant, icon, actionLabel, onAction, duration})` | Inserts a toast overlay. Auto-dismisses after `duration` (default 4 s). |
| `dismiss()` | Dismisses the current toast immediately with a reverse animation. |

**`show()` additional parameters:**

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `context` | `BuildContext` | | Required. Used to access the `Overlay`. |
| `duration` | `Duration` | `4 seconds` | Time before auto-dismiss |

## Design Tokens (Internals)

### Color Resolution

| Element | Token | Base Scale | Hex |
|---------|-------|------------|-----|
| Surface fill | `AuraColors.surfaceInverse` | green950 | #042914 |
| Border stroke | `AuraColors.alphaWhite20` | 20% white | #33FFFFFF |
| Message text | `AuraColors.textInverse` | white | #FFFFFF |
| Neutral icon | `AuraColors.iconInverse` | white | #FFFFFF |
| Success icon | `AuraColors.statusSuccessDefault` | emerald500 | #19F578 |
| Error icon | `AuraColors.statusErrorDefault` | red500 | #FB1010 |
| Warning icon | `AuraColors.statusWarningDefault` | amber500 | #FFA726 |
| Info icon | `AuraColors.statusInfoStrong` | teal700 | #00AFA2 |
| Action label | `AuraColors.interactiveSecondaryDefault` | teal400 | #5FFFF3 |

### Typography Resolution

| Element | Token | Font | Weight | Size | Line Height |
|---------|-------|------|--------|------|-------------|
| Message | `AuraTextStyles.labelMd` | Inter | 500 (Medium) | 14 px | Overridden to 140% via `lineHeight140` |
| Action label | `AuraTextStyles.labelMdStrong` | Inter | 600 (SemiBold) | 14 px | 120% |

### Spacing Tokens

| Token | Value | Usage in Component |
|-------|-------|--------------------|
| `AuraSpacing.heightMd` | 48 px | Min height constraint on the toast container |
| `AuraSpacing.space16` | 16 px | Horizontal padding; overlay left/right inset |
| `AuraSpacing.space12` | 12 px | Vertical padding; gap before action label |
| `AuraSpacing.space8` | 8 px | Gap between icon and message text |
| `AuraSpacing.space24` | 24 px | Overlay bottom offset (above safe area) |
| `AuraSpacing.radiusBase` | 16 px | Toast border radius |
| `AuraSpacing.radiusSm` | 8 px | Action label InkWell border radius |
| `AuraSpacing.borderWidthDefault` | 1 px | Border stroke width |
| `AuraSpacing.iconSm` | 16 px | Leading icon size |

### Motion Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `AuraMotion.durationSlow` | 300 ms | Entry and exit animation duration |
| `AuraMotion.easeOut` | `Curves.easeOut` | Entry animation curve |

### Shadow

`AuraShadows.medium` provides floating elevation: two layers of green950 alpha (8% blur 16, 4% blur 6).

### Icon Mapping

| Variant | Token | FontAwesome Glyph |
|---------|-------|-------------------|
| `success` | `AuraIcons.successFilled` | `solidCircleCheck` |
| `error` | `AuraIcons.errorFilled` | `circleExclamation` |
| `warning` | `AuraIcons.warningFilled` | `triangleExclamation` |
| `info` | `AuraIcons.infoFilled` | `circleInfo` |

## Widget Tree

```
Semantics (container, liveRegion, label: semanticLabel ?? message)
 └─ ConstrainedBox (minHeight: heightMd)
     └─ AuraBox (surfaceInverse, border, radiusBase, shadow: medium)
         └─ Row (mainAxisSize: min)
             ├─ [if icon] Icon (iconSm, _iconColor)
             ├─ [if icon] SizedBox(space8)
             ├─ Expanded → Text (message, labelMd + textInverse + lineHeight140)
             ├─ [if actionLabel] SizedBox(space12)
             └─ [if actionLabel] Semantics(button) → InkWell → Text (labelMdStrong + secondaryDefault)
```

The overlay wrapper (`_ToastOverlay`) positions the toast:

```
Positioned (left: space16, right: space16, bottom: safeArea + space24)
 └─ SlideTransition (offset 0,1 → 0,0, easeOut)
     └─ FadeTransition (opacity: animation)
         └─ Material(transparency)
             └─ AuraToast
```

Key details:
- `AuraBox` is used as the container primitive (not a raw `Container`).
- The toast stretches horizontally via `Positioned` left/right constraints, but `Row` uses `MainAxisSize.min` internally.
- `Expanded` on the text allows message wrapping while the action label stays compact.
- `MediaQuery.of(context).padding.bottom` ensures the toast sits above the system safe area.

## Usage Examples

### Show a success toast

```dart
AuraToastManager.show(
  context,
  message: 'Profile saved',
  variant: AuraToastVariant.success,
);
```

### Error toast with action

```dart
AuraToastManager.show(
  context,
  message: 'Failed to upload photo',
  variant: AuraToastVariant.error,
  actionLabel: 'Retry',
  onAction: () => retryUpload(),
);
```

### Neutral toast (no icon)

```dart
AuraToastManager.show(
  context,
  message: 'Link copied to clipboard',
);
```

### Custom duration

```dart
AuraToastManager.show(
  context,
  message: 'Processing payment...',
  variant: AuraToastVariant.info,
  duration: const Duration(seconds: 6),
);
```

### Widget usage (rare, for custom overlay management)

```dart
AuraToast(
  message: 'Item removed',
  variant: AuraToastVariant.warning,
  actionLabel: 'Undo',
  onAction: () => undoRemoval(),
)
```

### Dismiss programmatically

```dart
AuraToastManager.dismiss();
```

## Accessibility

- Wraps content in `Semantics(container: true, liveRegion: true, excludeSemantics: true)`. The `liveRegion` flag causes screen readers to announce the toast automatically when it appears.
- `semanticLabel` falls back to `message`. Provide a custom label when the message alone lacks sufficient context.
- Action label has its own `Semantics(button: true, label: actionLabel)` node so assistive tech identifies it as tappable.
- The action label is text-only with no minimum size constraint. Short labels may fall below the 48 px touch target minimum. Wrap in padding if needed.
- Variant meaning is communicated by icon shape in addition to colour, though the neutral variant shows no icon by default.

## Do / Don't

| Do | Don't |
|----|-------|
| Use `AuraToastManager.show` for fire-and-forget feedback | Instantiate `AuraToast` directly unless you manage your own overlay |
| Keep messages short (one line preferred) | Display multi-paragraph content in a toast |
| Use `actionLabel` for reversible actions ("Undo") | Put destructive actions in a toast (use a dialog) |
| Use `variant` to communicate status semantically | Show a neutral toast for errors or warnings |
| Let the manager handle single-toast queueing | Stack multiple toasts manually with raw overlays |
| Provide `semanticLabel` when the message is ambiguous | Rely solely on icon colour to convey meaning |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraAlert` | Persistent, inline feedback that should not auto-dismiss |
| `AuraButton` | Primary or secondary call-to-action (not inline feedback) |
| `AuraTag` | Static status labels or badges |
| `AuraBottomSheet` | Complex content or multi-step confirmations at the bottom |

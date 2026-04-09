# AuraCelebrationDialog

A centered modal dialog with a scale-up entrance animation. Designed for celebratory moments such as mission completions, reward purchases, and tier level-ups. The dialog scales from 0 to 1 with a smooth deceleration curve, creating an attention-grabbing reveal.

**Do not use for:** standard confirmations (use `AuraDialog`), bottom-anchored flows (use `AuraBottomSheet`), or inline feedback (use `AuraAlert`).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Static Method: `AuraCelebrationDialog.show<T>`

The class uses a private constructor and exposes a single static `show` method that wraps Flutter's `showDialog`.

### Parameters

| Parameter | Type | Default | Required | Description |
|-----------|------|---------|----------|-------------|
| `context` | `BuildContext` | | Yes | Build context used to show the dialog route |
| `builder` | `WidgetBuilder` | | Yes | Returns the dialog body content |
| `animationDuration` | `Duration?` | `AuraMotion.durationXSlow` (500 ms) | No | Total entrance animation length |
| `animationCurve` | `Curve?` | `Curves.easeOutCubic` | No | Easing curve for the scale and fade animation |
| `width` | `double` | `320` | No | Fixed width of the dialog container |
| `barrierDismissible` | `bool` | `true` | No | Whether tapping the scrim closes the dialog |
| `useRootNavigator` | `bool` | `false` | No | When true, pushes the dialog onto the root navigator |
| `semanticLabel` | `String?` | `'Celebration dialog'` | No | Screen reader label for the dialog container |

### Return Value

Returns `Future<T?>`, resolving when the dialog is dismissed. The value is whatever is passed to `Navigator.pop(context, result)` from inside the builder.

## Design Tokens (Internals)

### Color

| Token | Hex | Usage |
|-------|-----|-------|
| `AuraColors.surfaceRaised` | #FFFFFF (white) | Dialog container background |
| `Colors.transparent` | transparent | Material wrapper (allows content to render without a fill) |

### Spacing

| Token | Value | Usage |
|-------|-------|-------|
| `AuraSpacing.paddingModal` | 24 px (6 DU) | Internal padding on all four sides of the container |
| `AuraSpacing.radiusModal` | 40 px (10 DU) | Border radius of the dialog container |

### Motion

| Token | Value | Usage |
|-------|-------|-------|
| `AuraMotion.durationXSlow` | 500 ms | Default entrance animation duration |
| `Curves.easeOutCubic` | cubic bezier | Default entrance curve (fast start, smooth deceleration) |

The animation drives both `Transform.scale` (0 to 1) and `Opacity` (0 to 1, clamped) simultaneously via a single `TweenAnimationBuilder<double>`.

## Widget Tree

```
showDialog (barrier from Flutter)
 └─ Semantics (label: semanticLabel ?? 'Celebration dialog', container: true)
     └─ Center
         └─ TweenAnimationBuilder<double> (0→1, durationXSlow, easeOutCubic)
             └─ Transform.scale (scale: value)
                 └─ Opacity (opacity: value.clamp(0,1))
                     └─ Material (color: transparent)
                         └─ Container (width, paddingModal, surfaceRaised, radiusModal)
                             └─ builder(context)
```

Key details:
- `Center` keeps the dialog vertically and horizontally centered over the scrim.
- `TweenAnimationBuilder` provides a fire-and-forget entrance; no `AnimationController` is needed.
- `Transform.scale` and `Opacity` share the same tween value, so scale and fade are synchronized.
- `Material(color: transparent)` is required so that child `InkWell` widgets (like buttons) can render ripples.
- The dialog has a fixed `width` (default 320 lp). Height is determined by the builder content.

## Usage Examples

### Basic celebration

```dart
AuraCelebrationDialog.show(
  context: context,
  builder: (context) => Column(
    mainAxisSize: MainAxisSize.min,
    children: [
      Icon(Icons.check_circle, size: 56),
      SizedBox(height: AuraSpacing.space16),
      Text('Mission Complete!', style: AuraTextStyles.h2),
      SizedBox(height: AuraSpacing.space8),
      AuraButton(
        label: 'Continue',
        onPressed: () => Navigator.pop(context),
        fullWidth: true,
      ),
    ],
  ),
);
```

### Custom width and duration

```dart
AuraCelebrationDialog.show(
  context: context,
  width: 280,
  animationDuration: AuraMotion.durationXxSlow,
  animationCurve: Curves.elasticOut,
  builder: (context) => const Text('Reward unlocked!'),
);
```

### Non-dismissible (forced acknowledgement)

```dart
AuraCelebrationDialog.show(
  context: context,
  barrierDismissible: false,
  builder: (context) => Column(
    mainAxisSize: MainAxisSize.min,
    children: [
      Text('Level Up!', style: AuraTextStyles.h1),
      SizedBox(height: AuraSpacing.space16),
      AuraButton(
        label: 'Awesome',
        onPressed: () => Navigator.pop(context),
        fullWidth: true,
      ),
    ],
  ),
);
```

### Returning a result

```dart
final accepted = await AuraCelebrationDialog.show<bool>(
  context: context,
  builder: (context) => Column(
    mainAxisSize: MainAxisSize.min,
    children: [
      Text('Claim your reward?'),
      SizedBox(height: AuraSpacing.space16),
      AuraButton(
        label: 'Claim',
        onPressed: () => Navigator.pop(context, true),
        fullWidth: true,
      ),
    ],
  ),
);
```

## Accessibility

- The entire dialog is wrapped in `Semantics(label: ..., container: true)`, grouping all child content under a single labeled node.
- `semanticLabel` defaults to `'Celebration dialog'`. Provide a specific label for context (e.g., `'Mission complete reward dialog'`).
- The scrim barrier is managed by Flutter's `showDialog`, which announces the modal route to assistive technology automatically.
- `barrierDismissible: false` prevents accidental dismissal, which is important for celebrations that require user acknowledgement.
- Content inside the builder must supply its own accessibility (button labels, text semantics). The dialog wrapper does not add semantics to child widgets.

## Do / Don't

| Do | Don't |
|----|-------|
| Use for milestone celebrations (mission complete, level up, reward earned) | Use for routine confirmations or error dialogs |
| Provide a clear dismissal action (button or `barrierDismissible: true`) | Leave the user with no way to close the dialog |
| Set `barrierDismissible: false` when the user must acknowledge the result | Rely on scrim tap alone for critical reward claims |
| Keep builder content compact (icon, headline, one button) | Pack complex forms or long content into the dialog |
| Provide a descriptive `semanticLabel` for the specific celebration type | Use the default label when the celebration context is unclear |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraDialog` | Standard confirmation or information dialogs without celebration animation |
| `AuraBottomSheet` | Flows anchored to the bottom of the screen (detail views, action menus) |
| `AuraAlert` | Inline, non-blocking feedback (success banners, warning messages) |
| `AuraButton` | Commonly used inside the builder to provide a dismissal CTA |

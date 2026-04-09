# AuraCountdownPill

A pill-shaped badge that displays a live countdown timer with an optional text prefix. The pill ticks down every second from the given duration and fires a callback when it reaches zero. Designed for embedding inside dark buttons or banners (e.g. "Expires in 7:14:04").

**Do not use for:** static time displays (use `Text` with `AuraTextStyles`), progress indicators (use `AuraProgressBar`), or interactive timers the user can pause/reset.

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `prefix` | `String?` | `null` | No | Text displayed before the countdown (e.g. "Expires in") |
| `duration` | `Duration` | | Yes | The initial countdown duration |
| `onComplete` | `VoidCallback?` | `null` | No | Called when the countdown reaches zero |
| `onTick` | `ValueChanged<Duration>?` | `null` | No | Called every second with the remaining `Duration` |
| `alwaysShowHours` | `bool` | `true` | No | Whether to show hours even when remaining time is under one hour |
| `onDark` | `bool` | `false` | No | Set `true` when the pill sits on a dark surface |
| `semanticLabel` | `String?` | `null` | No | Screen reader label; falls back to the prefix + time string |

## Design Tokens (Internals)

### Color Resolution

The component resolves fill and text colors based on the `onDark` flag:

| Condition | Token (text) | Token (fill) | Hex (text) | Hex (fill) |
|-----------|-------------|-------------|------------|------------|
| Light surface (`onDark: false`) | `AuraColors.textInverse` | `AuraColors.alphaWhite20` | #FFFFFF | 20% white (`0x33FFFFFF`) |
| Dark surface (`onDark: true`) | `AuraColors.textPrimary` | `AuraColors.green950Alpha8` | #042914 | 8% green950 (`0x14042914`) |

### Typography Resolution

| Token | Font | Weight | Size | Line Height | Letter Spacing |
|-------|------|--------|------|-------------|----------------|
| `AuraTextStyles.labelSmLight` | Inter | 400 | 12 px | 100% | -0.24 px |

The component applies `FontFeature.tabularFigures()` so digits maintain consistent width as the countdown ticks.

### Spacing Tokens

| Token | Value | Usage in Component |
|-------|-------|--------------------|
| `AuraSpacing.space6` | 6 px | Vertical padding inside the pill |
| `AuraSpacing.space8` | 8 px | Horizontal padding inside the pill |
| `AuraSpacing.radiusFull` | 100 px | Fully rounded border radius (pill shape) |

## Timer Behavior

The pill is a `StatefulWidget` that manages an internal `Timer.periodic`:

- On mount, a 1-second periodic timer starts counting down from `duration`.
- Each tick decrements the remaining time by one second, calls `onTick` with the new value, and triggers a rebuild.
- When remaining time reaches zero, the timer cancels and `onComplete` fires.
- If the parent passes a new `duration` via `didUpdateWidget`, the timer resets and restarts from the new value.
- The timer is cancelled in `dispose` to prevent leaks.

### Time Formatting

| Condition | Format | Example |
|-----------|--------|---------|
| Hours > 0, or `alwaysShowHours: true` | `H:MM:SS` | `7:14:04` |
| Hours = 0 and `alwaysShowHours: false` | `MM:SS` | `14:04` |

Hours are not zero-padded. Minutes and seconds are always zero-padded to two digits.

## Widget Tree

```
Semantics (liveRegion: true, label: semanticLabel ?? displayText, excludeSemantics: true)
 └─ Container
     ├─ padding: vertical space6, horizontal space8
     ├─ decoration: BoxDecoration(color: fillColor, borderRadius: radiusFull)
     └─ Text (displayText, labelSmLight + tabularFigures + color override)
```

Key details:
- `Semantics` uses `liveRegion: true` so screen readers announce updates as the countdown ticks.
- `excludeSemantics: true` prevents the child `Text` from creating a duplicate announcement.
- The `Container` decoration uses `radiusFull` (100 px) to produce the pill shape regardless of content width.

## Usage Examples

### Basic countdown on a dark button

```dart
AuraCountdownPill(
  prefix: 'Expires in',
  duration: Duration(hours: 7, minutes: 14, seconds: 4),
  onComplete: () => handleExpiry(),
)
```

### Time-only display (no prefix)

```dart
AuraCountdownPill(
  duration: Duration(minutes: 5),
  onComplete: () => showTimeUp(),
)
```

### On a dark surface

```dart
Container(
  color: AuraColors.surfaceInverse,
  padding: EdgeInsets.all(AuraSpacing.space16),
  child: AuraCountdownPill(
    prefix: 'Ends in',
    duration: Duration(hours: 1, minutes: 30),
    onDark: true,
    onComplete: () => handleEnd(),
  ),
)
```

### Short countdown without hours

```dart
AuraCountdownPill(
  duration: Duration(minutes: 2, seconds: 30),
  alwaysShowHours: false,
  onComplete: () => handleExpiry(),
)
```

### Listening to each tick

```dart
AuraCountdownPill(
  prefix: 'Time left',
  duration: Duration(minutes: 10),
  onTick: (remaining) {
    if (remaining.inSeconds == 30) showWarning();
  },
  onComplete: () => navigateAway(),
)
```

## Accessibility

- Wraps content in `Semantics(liveRegion: true, excludeSemantics: true)`.
- `semanticLabel` falls back to the full display text (prefix + time). Provide a custom label when the prefix alone is ambiguous.
- `liveRegion: true` ensures assistive technology announces countdown changes. Note: frequent 1-second announcements may be verbose. Consider providing a `semanticLabel` that updates less frequently for long countdowns.
- Non-interactive component, so touch target size requirements do not apply.
- Time text does not rely on color alone: the numeric format conveys meaning independently.

## Do / Don't

| Do | Don't |
|----|-------|
| Use inside dark banners or buttons for urgency indicators | Use for static timestamps or dates |
| Set `onDark: true` when placed on dark surfaces | Rely on default colors on dark backgrounds |
| Provide `semanticLabel` for screen reader clarity | Let verbose per-second announcements go unchecked on long timers |
| Use `onTick` for threshold warnings (e.g. 30 seconds left) | Poll the widget externally for remaining time |
| Let the widget manage its own timer lifecycle | Create an external `Timer` and rebuild the pill manually |
| Use `alwaysShowHours: false` for short sub-minute countdowns | Force hours display on a 10-second countdown |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraTag` | Static, non-animated labels or badges |
| `AuraButton` | Interactive actions (the pill itself is display-only) |
| `AuraProgressBar` | Visual progress toward a goal rather than time remaining |
| `AuraChip` | Selectable or dismissible compact elements |

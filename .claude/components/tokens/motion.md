# Motion Tokens

All motion values are accessed via `AuraMotion.*`. Use these for all animations and transitions.

```dart
import 'package:aura_ds/aura_ds.dart';
```

## Rules

1. **Never hardcode durations.** No `Duration(milliseconds: 200)`.
2. **Never hardcode curves.** No `Curves.easeInOut` directly.
3. **Match duration to purpose.** Fast for micro-interactions, slow for layout transitions.
4. **Respect reduced motion.** For users who prefer reduced motion, skip non-essential animations. Essential state changes (e.g., toggle on/off) should still animate but use `durationFast`.

## Duration Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `durationFast` | 100 ms | Opacity changes, color shifts, toggle flips |
| `durationNormal` | 200 ms | Button states, card hovers, menu opens |
| `durationSlow` | 300 ms | Page transitions, modal entrances, panel slides |
| `durationXSlow` | 500 ms | Hero animations, onboarding sequences, reveals |
| `durationXxSlow` | 800 ms | Bounce-in modals, confetti, celebration reveals |
| `durationSpinner` | 1000 ms | Full rotation cycle for loading spinners |

## Easing Curves

| Token | Flutter Curve | Usage |
|-------|--------------|-------|
| `easeIn` | `Curves.easeIn` | Elements leaving the screen, fading out |
| `easeOut` | `Curves.easeOut` | Elements entering the screen, fading in |
| `easeInOut` | `Curves.easeInOut` | State transitions, general-purpose animations |
| `elasticOut` | `Curves.elasticOut` | Celebration modals, reward reveals, sync success |
| `bounceOut` | `Curves.bounceOut` | Step completion bounces, badge entrances |

## Choosing Duration + Curve

| Animation Type | Duration | Curve |
|---------------|----------|-------|
| Button color change | `durationFast` | `easeInOut` |
| Toggle switch | `durationFast` | `easeInOut` |
| Dropdown open/close | `durationNormal` | `easeOut` / `easeIn` |
| Bottom sheet slide | `durationSlow` | `easeOut` |
| Page transition | `durationSlow` | `easeInOut` |
| Modal entrance | `durationSlow` | `easeOut` |
| Celebration/reward | `durationXxSlow` | `elasticOut` |
| Loading spinner | `durationSpinner` | linear (Flutter default) |

## Common Patterns

### AnimatedContainer

```dart
AnimatedContainer(
  duration: AuraMotion.durationNormal,
  curve: AuraMotion.easeInOut,
  color: isActive ? AuraColors.interactivePrimaryDefault : AuraColors.surfaceRaised,
  child: content,
)
```

### Custom animation controller

```dart
_controller = AnimationController(
  duration: AuraMotion.durationSlow,
  vsync: this,
);

_animation = CurvedAnimation(
  parent: _controller,
  curve: AuraMotion.easeOut,
);
```

### Implicit animation

```dart
AnimatedOpacity(
  opacity: isVisible ? 1.0 : 0.0,
  duration: AuraMotion.durationFast,
  curve: AuraMotion.easeInOut,
  child: content,
)
```

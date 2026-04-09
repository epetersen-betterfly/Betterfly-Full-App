# AuraStepper

Horizontal multi-step progress indicator with connected dots and optional labels. Shows completed, current, and upcoming steps at a glance. Use for onboarding flows, multi-step forms, and checkout sequences.

**Do not use for:** single-step progress (use `AuraProgressBar`), navigation between tabs (use `AuraTabBar`), or interactive step selection (this widget is read-only).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `steps` | `List<String>` | | Yes | Step labels. Must contain at least 2 items. |
| `currentStep` | `int` | `0` | No | Active step index (0-based). Clamped to valid range at render time. |
| `showLabels` | `bool` | `true` | No | Whether to show step labels below the dots. |
| `onDark` | `bool` | `false` | No | Set `true` on dark surfaces for correct upcoming/label colors. |
| `semanticLabel` | `String?` | `null` | No | Screen reader label. Falls back to `'Step N of M'`. |

## Design Tokens (Internals)

### Dot Color Resolution

The component resolves dot fill color per step via `_dotColor`:

| Step State | Token | Base Scale | Hex |
|------------|-------|------------|-----|
| Completed | `AuraColors.interactivePrimaryDefault` | green950 | #042914 |
| Current | `AuraColors.interactivePrimaryDefault` | green950 | #042914 |
| Upcoming (light) | `AuraColors.borderDefault` | neutral400 | #D4D2CB |
| Upcoming (dark) | `AuraColors.alphaWhite20` | 20% white | #33FFFFFF |

### Connector Line Color Resolution

Connector lines between dots resolve via `_lineColor`:

| Segment State | Token | Base Scale | Hex |
|---------------|-------|------------|-----|
| Before current step | `AuraColors.interactivePrimaryDefault` | green950 | #042914 |
| At or after current step (light) | `AuraColors.borderDefault` | neutral400 | #D4D2CB |
| At or after current step (dark) | `AuraColors.alphaWhite20` | 20% white | #33FFFFFF |

### Label Color Resolution

Labels resolve via `_labelColor`:

| Step State | Surface | Token | Base Scale | Hex |
|------------|---------|-------|------------|-----|
| Completed / Current | Light | `AuraColors.textPrimary` | green950 | #042914 |
| Completed / Current | Dark | `AuraColors.textInverse` | white | #FFFFFF |
| Upcoming | Light | `AuraColors.textSecondary` | neutral700 | #737168 |
| Upcoming | Dark | `AuraColors.textInverseSubtle` | alphaWhite60 | 60% white |

### Typography

| Token | Font | Weight | Size | Line Height | Letter Spacing |
|-------|------|--------|------|-------------|----------------|
| `AuraTextStyles.labelSm` | Inter | 500 (Medium) | 12 px | 100% | -0.24 px |

The label style is applied via `copyWith(color:)` to override color per step.

### Spacing Tokens

| Token | Value | Usage in Component |
|-------|-------|--------------------|
| `AuraSpacing.space16` | 16 px | Current (active) dot diameter |
| `AuraSpacing.space12` | 12 px | Non-current dot diameter |
| `AuraSpacing.space8` | 8 px | Gap between dot row and label row; check icon size |
| `AuraSpacing.borderWidthDefault` | 1 px | Connector line height; current dot border width |

### Icon

| Icon | Size | Color Token | Usage |
|------|------|-------------|-------|
| `Icons.check` (Material) | `AuraSpacing.space8` (8 px) | `AuraColors.interactivePrimaryOnDefault` (white) | Shown inside completed dots |

Note: this uses a Material icon rather than an `AuraIcons` token. This is a known gap tracked in the spec.

## Widget Tree

```
Semantics (label: semanticLabel ?? 'Step N of M', excludeSemantics: true)
 └─ Column (mainAxisSize: min)
     ├─ Row (dots + connectors)
     │   ├─ _buildDot(0)
     │   ├─ Expanded → Container (height: borderWidthDefault, color: _lineColor)
     │   ├─ _buildDot(1)
     │   ├─ Expanded → Container (connector)
     │   ├─ _buildDot(2)
     │   └─ ... repeating pattern
     ├─ [if showLabels] SizedBox(height: space8)
     └─ [if showLabels] Row
         ├─ Expanded → Text (steps[0], textAlign: left)
         ├─ Expanded → Text (steps[1], textAlign: center)
         └─ Expanded → Text (steps[last], textAlign: right)
```

Key details:
- `currentStep` is clamped to `[0, steps.length - 1]` before rendering.
- Connectors use `Expanded` so they fill available space evenly between dots.
- The current dot is 16 px; all other dots are 12 px. The size difference provides non-color differentiation.
- Label text alignment varies: first label left-aligned, last label right-aligned, middle labels centered.
- Completed dots contain a small check icon for non-color reinforcement of state.

## Usage Examples

### Basic three-step stepper

```dart
AuraStepper(
  steps: ['Account', 'Profile', 'Confirm'],
  currentStep: 1,
)
```

### Without labels

```dart
AuraStepper(
  steps: ['Step 1', 'Step 2', 'Step 3', 'Step 4'],
  currentStep: 2,
  showLabels: false,
)
```

### On a dark surface

```dart
Container(
  color: AuraColors.surfaceInverse,
  padding: EdgeInsets.all(AuraSpacing.space16),
  child: AuraStepper(
    steps: ['Details', 'Payment', 'Review'],
    currentStep: 0,
    onDark: true,
  ),
)
```

### Five-step onboarding flow (all complete)

```dart
AuraStepper(
  steps: ['Welcome', 'Goals', 'Profile', 'Plan', 'Done'],
  currentStep: 4,
)
```

### Custom semantic label

```dart
AuraStepper(
  steps: ['Basics', 'Preferences', 'Confirmation'],
  currentStep: 1,
  semanticLabel: 'Onboarding progress, step 2 of 3',
)
```

## Accessibility

- Wraps the entire widget in `Semantics(excludeSemantics: true)` with a descriptive label.
- `semanticLabel` falls back to `'Step N of M'` where N is `currentStep + 1` and M is `steps.length`.
- Non-interactive: the widget is a read-only indicator, so no tap targets or focus traversal are needed.
- Color independence: completed steps pair color with a check icon; the current step uses a larger dot size (16 px vs 12 px) to communicate state without relying on color alone.

## Do / Don't

| Do | Don't |
|----|-------|
| Use for linear, sequential flows (onboarding, checkout) | Use for non-linear navigation where users jump between steps |
| Keep step count between 2 and 5 for readability | Use more than 5 steps (labels will truncate or become unreadable) |
| Set `onDark: true` when placed on dark surfaces | Rely on default colors on inverse backgrounds |
| Provide `semanticLabel` for additional context | Omit semantic information in accessibility-critical flows |
| Set `showLabels: false` when step names are redundant | Hide labels when the step names carry important meaning |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraProgressBar` | Continuous progress (percentage-based, not discrete steps) |
| `AuraTabBar` | Interactive tab switching between content sections |
| `AuraTag` | Static status badges or labels |

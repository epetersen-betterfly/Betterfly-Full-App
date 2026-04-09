# AuraDialogSheet

Bottom-aligned modal dialog with rounded corners, elevation shadow, and an optional close button. Designed for onboarding flows, consent screens, and promotional overlays. It slides up from the bottom using a custom route with an ease-out-cubic curve.

**Do not use for:** scrollable content lists (use `AuraBottomSheet`), quick confirmations (use `AuraAlert`), or persistent navigation panels (use `AuraDrawer`).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Static Method: `AuraDialogSheet.show<T>`

The class has a private constructor. All interaction goes through the static `show` method, which pushes a custom `PopupRoute` onto the navigator.

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `context` | `BuildContext` | | Yes | Build context used to resolve the navigator |
| `builder` | `WidgetBuilder` | | Yes | Provides the sheet body content |
| `showCloseButton` | `bool` | `true` | No | Renders a secondary `AuraIconButton` in the top-right corner |
| `isDark` | `bool` | `false` | No | Switches from light surface to inverse (dark) surface |
| `borderRadius` | `double?` | `null` | No | Overrides the default `AuraSpacing.radiusModal` (40 px) |
| `barrierDismissible` | `bool` | `true` | No | Whether tapping the scrim closes the sheet |
| `useRootNavigator` | `bool` | `false` | No | Pushes the route onto the root navigator instead of the nearest one |
| `semanticLabel` | `String?` | `null` | No | Custom screen-reader label; falls back to `'Dialog sheet'` |
| `overflowImage` | `Widget?` | `null` | No | Widget centred above the sheet, bleeding beyond the top edge |
| `overflowImageHeight` | `double?` | `null` | No | Height of the overflow image (required when `overflowImage` is set) |
| `overflowFraction` | `double` | `0.33` | No | Fraction of the image above the modal (0.0 = fully inside, 1.0 = fully above) |
| `allowOverflow` | `bool` | `false` | No | Disables clip on the sheet container when `true` |

## Design Tokens (Internals)

### Color Resolution

The body resolves its background via the `_surfaceColor` getter:

| Condition | Token | Base Scale | Hex |
|-----------|-------|------------|-----|
| Light (default) | `AuraColors.surfaceRaised` | white | #FFFFFF |
| Dark (`isDark: true`) | `AuraColors.surfaceInverse` | green950 | #042914 |

The scrim overlay applies `AuraOpacity.barrier` (0.50) to `Colors.black`, producing a 50% black backdrop.

### Shadow

The sheet container uses `AuraShadows.large`, which consists of two layers:

| Layer | Color Token | Blur | Offset |
|-------|-------------|------|--------|
| Primary | `AuraColors.green950Alpha12` | 32 px | (0, 8) |
| Secondary | `AuraColors.green950Alpha4` | 12 px | (0, 4) |

### Spacing Tokens

| Token | Value | Usage in Component |
|-------|-------|--------------------|
| `AuraSpacing.space8` | 8 px | Horizontal outer margin (left and right) |
| `AuraSpacing.space16` | 16 px | Close button inset from top and right edges |
| `AuraSpacing.space20` | 20 px | Bottom outer margin |
| `AuraSpacing.space48` | 48 px | Reserved height for the close button row |
| `AuraSpacing.paddingModal` | 24 px | Content padding (all sides when no close button; left, right, bottom when close button is visible) |
| `AuraSpacing.radiusModal` | 40 px | Default border radius of the sheet container |

### Motion

The custom `_SlideUpDialogRoute` animates the sheet upward:

| Property | Value |
|----------|-------|
| Duration | 350 ms |
| Curve | `Curves.easeOutCubic` |
| Tween | `Offset(0, 1)` to `Offset.zero` (full slide from bottom) |

## Widget Tree

```
Navigator.push (_SlideUpDialogRoute)
 └─ Semantics (label: semanticLabel ?? 'Dialog sheet', container: true)
     └─ Align (bottomCenter)
         └─ Padding (left: space8, right: space8, bottom: space20)
             └─ Material (transparent)
                 └─ [if overflowImage] Stack (Clip.none, bottomCenter)
                 │   ├─ Padding (top: visibleInSheet) → Container (sheet)
                 │   └─ Positioned (top:0, full width) → Center → overflowImage
                 └─ Container (color: _surfaceColor, borderRadius, boxShadow: large)
                     └─ Stack
                         ├─ Padding (top varies, sides: paddingModal)
                         │   └─ child (builder result)
                         └─ [if showCloseButton] Positioned (top: space16, right: space16)
                             └─ AuraIconButton (close, secondary, onDark: isDark)
```

Key details:
- When `showCloseButton` is `true`, top padding is `space16 + space48 + space16` (80 px total) to reserve room for the close button without overlapping content.
- When `showCloseButton` is `false`, top padding falls back to `paddingModal` (24 px).
- The overflow image layout uses a parent `Stack` with `Clip.none` so the image can extend above the sheet.
- `allowOverflow` controls the inner container's `clipBehavior`, not the outer overflow stack.

## Usage Examples

### Basic dialog sheet

```dart
AuraDialogSheet.show(
  context: context,
  builder: (context) => Column(
    mainAxisSize: MainAxisSize.min,
    children: [
      Text('Welcome!'),
      SizedBox(height: AuraSpacing.space16),
      AuraButton(
        label: 'Continue',
        onPressed: () => Navigator.pop(context),
      ),
    ],
  ),
);
```

### Dark variant

```dart
AuraDialogSheet.show(
  context: context,
  isDark: true,
  builder: (context) => Column(
    mainAxisSize: MainAxisSize.min,
    children: [
      Text('Exclusive offer', style: AuraTextStyles.headingSm.copyWith(
        color: AuraColors.textInverse,
      )),
      SizedBox(height: AuraSpacing.space8),
      Text('Unlock premium features today.', style: AuraTextStyles.bodyMd.copyWith(
        color: AuraColors.textInverse,
      )),
    ],
  ),
);
```

### Non-dismissible (consent flow)

```dart
AuraDialogSheet.show(
  context: context,
  barrierDismissible: false,
  showCloseButton: false,
  semanticLabel: 'Terms and conditions',
  builder: (context) => Column(
    mainAxisSize: MainAxisSize.min,
    children: [
      Text('Please accept the terms to continue.'),
      SizedBox(height: AuraSpacing.space16),
      AuraButton(
        label: 'Accept',
        onPressed: () => Navigator.pop(context, true),
      ),
    ],
  ),
);
```

### With overflow image (mascot)

```dart
AuraDialogSheet.show(
  context: context,
  overflowImage: Image.asset('assets/mascot.png', height: 120),
  overflowImageHeight: 120,
  overflowFraction: 0.4,
  builder: (context) => Column(
    mainAxisSize: MainAxisSize.min,
    children: [
      Text('Meet your guide!'),
      SizedBox(height: AuraSpacing.space16),
      AuraButton(
        label: 'Get started',
        onPressed: () => Navigator.pop(context),
      ),
    ],
  ),
);
```

## Accessibility

- Wraps the entire dialog in `Semantics(label:, container: true)`.
- `semanticLabel` defaults to `'Dialog sheet'`. Provide a specific label for context (e.g., `'Terms and conditions dialog'`).
- Close button uses `AuraIconButton` with `semanticLabel: 'Close'`, guaranteeing a 48x48 px touch target.
- The route barrier has `barrierLabel: 'Dismiss'` for screen readers.
- Focus is not automatically trapped. If the dialog contains a form, consider wrapping content in a `FocusScope` or using `autofocus` on the primary action.

## Do / Don't

| Do | Don't |
|----|-------|
| Use for onboarding, consent, and promotional overlays | Use for scrollable lists or complex forms (use `AuraBottomSheet`) |
| Set `barrierDismissible: false` when the user must take an action | Leave barrier dismissible on mandatory consent flows |
| Provide a descriptive `semanticLabel` for each dialog | Rely on the default label when the purpose is specific |
| Use `overflowImage` for mascots or illustrations that bleed above the sheet | Place large images inside the body content where they compete with text |
| Set `isDark: true` and update child text colors together | Toggle `isDark` without adjusting child text to inverse colors |
| Keep body content in a `Column(mainAxisSize: MainAxisSize.min)` | Let body content expand to fill the screen (sheet should size to content) |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraBottomSheet` | Draggable sheets with a handle, scrollable content, variable snap heights |
| `AuraAlert` | Quick confirmations or destructive-action warnings with predefined layouts |
| `AuraModal` | Centred dialogs that are not bottom-aligned |
| `AuraButton` | The primary action inside the sheet body |
| `AuraIconButton` | Used internally for the close button (secondary variant) |

# AuraBottomSheet

Modal surface that slides up from the bottom edge with an optional drag handle for swipe-to-dismiss. Uses `showModalBottomSheet` internally with Aura tokens for consistent radius, scrim, and handle styling. Designed for detail views, action menus, filters, and form inputs.

**Do not use for:** persistent surfaces that remain on screen (use `Scaffold.bottomSheet`), full-screen takeovers (use a page route), or inline expandable content (use `AuraAccordion`).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Enum: `AuraBottomSheetHeight`

| Value | Fraction | Use Case |
|-------|----------|----------|
| `content` | Fits child | Simple action menus, short confirmations |
| `percent60` | 60% | Detail views, filters |
| `percent80` | 80% | Forms, multi-section content |
| `percent90` | 90% | Long scrollable content |
| `percent95` | 95% | Full-detail views, immersive content |

### Static Method: `AuraBottomSheet.show<T>()`

Returns `Future<T?>`. The class has a private constructor; all usage goes through this static method.

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `context` | `BuildContext` | | Yes | Build context for showing the modal |
| `builder` | `WidgetBuilder` | | Yes | Provides the sheet body content |
| `height` | `AuraBottomSheetHeight` | `.content` | No | Controls sheet sizing mode |
| `showDragHandle` | `bool` | `true` | No | Toggles drag handle visibility |
| `isDismissible` | `bool` | `true` | No | Whether tapping the scrim closes the sheet |
| `enableDrag` | `bool` | `true` | No | Whether the sheet can be swiped to dismiss |
| `useRootNavigator` | `bool` | `false` | No | Whether to use the root navigator |
| `semanticLabel` | `String?` | `null` | No | Screen reader label; falls back to `'Bottom sheet'` |

## Design Tokens (Internals)

### Color Tokens

| Token | Base Scale | Resolved Value | Usage |
|-------|------------|----------------|-------|
| `AuraColors.surfaceRaised` | white | `#FFFFFF` | Sheet background fill |
| `AuraColors.borderSubtle` | neutral200 | `#EBE9E1` | Drag handle fill color |
| `Colors.black` + `AuraOpacity.barrier` | | `rgba(0,0,0,0.50)` | Scrim overlay behind sheet |

### Spacing Tokens

| Token | Resolved Value | Usage |
|-------|----------------|-------|
| `AuraSpacing.radiusModal` | 40 px | Top-left and top-right corner radius |
| `AuraSpacing.radiusFull` | 100 px | Drag handle pill radius |
| `AuraSpacing.dragHandleWidth` | 40 px | Drag handle bar width |
| `AuraSpacing.dragHandleHeight` | 4 px | Drag handle bar height |
| `AuraSpacing.space12` | 12 px | Drag handle top margin |
| `AuraSpacing.paddingModal` | 24 px | Recommended content padding (not applied automatically) |

## Widget Tree

```
Semantics (label: semanticLabel ?? 'Bottom sheet', container: true)
 └─ [if fraction] FractionallySizedBox (heightFactor: fraction)
     └─ Container (surfaceRaised bg, radiusModal top corners)
         └─ Column (min or max mainAxisSize)
             ├─ [if showDragHandle] Center
             │   └─ Container (dragHandleWidth x dragHandleHeight, borderSubtle, radiusFull)
             │       margin: top space12
             ├─ [if fraction] Expanded → child
             └─ [else] child
```

Key details:
- `Column` uses `MainAxisSize.min` in content mode so the sheet hugs its child.
- In percentage modes, `Column` switches to `MainAxisSize.max` and wraps the child in `Expanded`.
- `backgroundColor` is set to `Colors.transparent` on the underlying `showModalBottomSheet` so the custom `Container` decoration controls the appearance.
- `isScrollControlled: true` is always set, allowing percentage-based heights to exceed the default half-screen limit.

## Usage Examples

### Basic content-sized sheet

```dart
AuraBottomSheet.show(
  context: context,
  builder: (context) => Padding(
    padding: EdgeInsets.all(AuraSpacing.paddingModal),
    child: Text('Hello from the sheet'),
  ),
);
```

### 60% height with scrollable content

```dart
AuraBottomSheet.show(
  context: context,
  height: AuraBottomSheetHeight.percent60,
  builder: (context) => ListView(
    padding: EdgeInsets.all(AuraSpacing.paddingModal),
    children: items.map((item) => AuraListItem(title: item.name)).toList(),
  ),
);
```

### Non-dismissible confirmation

```dart
AuraBottomSheet.show(
  context: context,
  isDismissible: false,
  enableDrag: false,
  semanticLabel: 'Confirm deletion',
  builder: (context) => Padding(
    padding: EdgeInsets.all(AuraSpacing.paddingModal),
    child: Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        Text('Are you sure?'),
        SizedBox(height: AuraSpacing.space16),
        AuraButton(text: 'Delete', onPressed: () => Navigator.pop(context, true)),
      ],
    ),
  ),
);
```

### Capturing a result

```dart
final confirmed = await AuraBottomSheet.show<bool>(
  context: context,
  builder: (context) => Padding(
    padding: EdgeInsets.all(AuraSpacing.paddingModal),
    child: AuraButton(
      text: 'Confirm',
      onPressed: () => Navigator.pop(context, true),
    ),
  ),
);

if (confirmed == true) {
  // proceed
}
```

### Without drag handle

```dart
AuraBottomSheet.show(
  context: context,
  showDragHandle: false,
  builder: (context) => Padding(
    padding: EdgeInsets.all(AuraSpacing.paddingModal),
    child: Text('Clean sheet, no handle'),
  ),
);
```

### Near full-screen immersive view

```dart
AuraBottomSheet.show(
  context: context,
  height: AuraBottomSheetHeight.percent95,
  semanticLabel: 'Activity details',
  builder: (context) => ActivityDetailView(activity: activity),
);
```

## Accessibility

- Wraps the entire sheet body in `Semantics(label: ..., container: true)`.
- `semanticLabel` falls back to `'Bottom sheet'`. Provide a descriptive label when the sheet purpose is not obvious (e.g., `'Filter options'`, `'Confirm deletion'`).
- `isDismissible` and `enableDrag` control whether the user can close the sheet via scrim tap or swipe. When both are `false`, ensure the sheet content includes an explicit close action.
- The drag handle is visual-only and has no semantic role. Dismissal relies on the swipe gesture recognized by `showModalBottomSheet`.
- Focus is trapped inside the modal by Flutter's built-in modal barrier.

## Do / Don't

| Do | Don't |
|----|-------|
| Use `paddingModal` for consistent content insets | Hardcode padding values inside the builder |
| Provide `semanticLabel` describing the sheet's purpose | Leave the default `'Bottom sheet'` label when context is specific |
| Set `isDismissible: false` for destructive confirmations | Disable dismiss without providing an in-sheet close action |
| Use `height: .content` for short, predictable content | Force a percentage height on content that fits in one screen |
| Wrap scrollable content in `ListView` or `SingleChildScrollView` | Place unbounded lists inside the content-sized mode |
| Return a value via `Navigator.pop(context, result)` | Use global state to communicate the sheet outcome |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraDialog` | Centered modal for alerts, confirmations with few actions |
| `AuraDrawer` | Side-anchored navigation or settings panel |
| `AuraAccordion` | Inline expandable/collapsible content within the page |
| `AuraListItem` | Tappable rows often used as children inside a bottom sheet |
| `AuraButton` | Primary action trigger that might open a bottom sheet |

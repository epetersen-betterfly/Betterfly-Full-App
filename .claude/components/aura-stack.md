# AuraStack (AuraColumn / AuraRow)

Vertical and horizontal layout primitives that automatically insert consistent spacing between children using Aura spacing tokens. Eliminates manual `SizedBox` spacers between every child in a `Column` or `Row`.

**Layer:** Primitive (compositional building block, not an end-user-facing component).

**Do not use for:** complex responsive layouts (use Flutter's built-in `Wrap`, `Flex`, or `LayoutBuilder`), single-child containers (use `Padding` or `AuraSurface`), or overlapping layers (use Flutter's `Stack`).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Widgets

This file defines two widgets that share an identical API:

| Widget | Direction | Underlying Widget |
|--------|-----------|-------------------|
| `AuraColumn` | Vertical | Flutter `Column` |
| `AuraRow` | Horizontal | Flutter `Row` |

### Properties

Properties are identical for both `AuraColumn` and `AuraRow`:

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `children` | `List<Widget>` | | Yes | The widgets to lay out |
| `spacing` | `double` | `AuraSpacing.space16` | No | Space inserted between each child. Accepts any `AuraSpacing.space*` token. |
| `mainAxisAlignment` | `MainAxisAlignment` | `.start` | No | Alignment along the main axis (vertical for Column, horizontal for Row) |
| `crossAxisAlignment` | `CrossAxisAlignment` | `.start` | No | Alignment along the cross axis |
| `mainAxisSize` | `MainAxisSize` | `.min` | No | How much space the layout occupies along its main axis. Defaults to shrink-to-fit. |

## Design Tokens (Internals)

### Spacing

| Token | Value | Usage in Primitive |
|-------|-------|--------------------|
| `AuraSpacing.space16` | 16 px | Default gap between children |

No other foundation tokens are referenced. Colors, typography, and radii are not used because this is a pure layout primitive.

### Common Spacing Values

Any `AuraSpacing.space*` token can be passed to `spacing`:

| Token | Value | Typical Use Case |
|-------|-------|------------------|
| `AuraSpacing.space4` | 4 px | Tight inline gaps |
| `AuraSpacing.space8` | 8 px | Compact element gaps |
| `AuraSpacing.space12` | 12 px | Form field vertical gaps |
| `AuraSpacing.space16` | 16 px | Standard content spacing (default) |
| `AuraSpacing.space24` | 24 px | Section gaps, card-to-card spacing |
| `AuraSpacing.space32` | 32 px | Major section dividers |

## Widget Tree

### AuraColumn

```
Semantics (container: true)
 └─ Column (mainAxisAlignment, crossAxisAlignment, mainAxisSize)
     ├─ children[0]
     ├─ SizedBox(height: spacing)
     ├─ children[1]
     ├─ SizedBox(height: spacing)
     └─ children[2]
```

### AuraRow

```
Semantics (container: true)
 └─ Row (mainAxisAlignment, crossAxisAlignment, mainAxisSize)
     ├─ children[0]
     ├─ SizedBox(width: spacing)
     ├─ children[1]
     ├─ SizedBox(width: spacing)
     └─ children[2]
```

Key details:
- Spacing is inserted via the private `_intersperse` helper, which places a `SizedBox` between every adjacent pair of children.
- Lists with 0 or 1 children are returned unchanged (no empty spacers).
- `MainAxisSize.min` by default, so the layout only takes the space it needs.

## Usage Examples

### Basic vertical layout

```dart
AuraColumn(
  children: [
    AuraText('Title'),
    AuraText('Subtitle'),
    AuraButton(label: 'Continue', onPressed: () {}),
  ],
)
```

### Compact vertical layout

```dart
AuraColumn(
  spacing: AuraSpacing.space8,
  children: [
    AuraText('Item 1'),
    AuraText('Item 2'),
    AuraText('Item 3'),
  ],
)
```

### Horizontal layout with alignment

```dart
AuraRow(
  spacing: AuraSpacing.space8,
  mainAxisAlignment: MainAxisAlignment.spaceBetween,
  children: [
    AuraIcon(icon: AuraIcons.notification),
    AuraText('Notifications'),
  ],
)
```

### Full-width column

```dart
AuraColumn(
  crossAxisAlignment: CrossAxisAlignment.stretch,
  spacing: AuraSpacing.space24,
  children: [
    AuraCard(child: AuraText('Section A')),
    AuraCard(child: AuraText('Section B')),
  ],
)
```

### Nested layouts

```dart
AuraColumn(
  spacing: AuraSpacing.space24,
  children: [
    AuraText('Header'),
    AuraRow(
      spacing: AuraSpacing.space12,
      children: [
        AuraButton(label: 'Cancel', onPressed: () {}),
        AuraButton(label: 'Confirm', onPressed: () {}),
      ],
    ),
  ],
)
```

## Accessibility

- Both widgets wrap their content in `Semantics(container: true)`, so assistive technologies treat the layout as a logical grouping.
- No required labels. These are structural layout primitives with no interactive behavior.
- Focus order follows child order: top-to-bottom for `AuraColumn`, left-to-right for `AuraRow`.
- Touch target sizing is not applicable (non-interactive). Interactive children are responsible for their own touch targets.

## Do / Don't

| Do | Don't |
|----|-------|
| Use `AuraColumn` and `AuraRow` to get consistent spacing without manual `SizedBox` | Use raw `Column` or `Row` with manual `SizedBox` spacers throughout the app |
| Pass an `AuraSpacing.space*` token to `spacing` | Pass a hardcoded numeric value (e.g., `spacing: 12`) |
| Nest `AuraRow` inside `AuraColumn` for compound layouts | Use a single `AuraColumn` with manual horizontal arrangements |
| Use `MainAxisSize.max` when the layout should fill available space | Wrap in `Expanded` when `mainAxisSize: MainAxisSize.max` would suffice |
| Keep `MainAxisSize.min` (default) for content-hugging layouts | Set `.max` when you only need the layout to fit its content |

## Related Primitives and Components

| Widget | When to Use Instead |
|--------|-------------------|
| `AuraSurface` | When you need a styled container with background, border, or elevation |
| `AuraCard` | When you need a surface with predefined card styling |
| Flutter `Wrap` | When children should flow to the next line when space runs out |
| Flutter `Stack` | When children should overlap or be positioned absolutely |
| `AuraGlassMorphism` | When you need a frosted-glass container rather than a plain layout |

## Implementation Notes

- File: `ds/lib/primitives/stack.dart`
- Both `AuraColumn` and `AuraRow` are `const`-constructible.
- The `_intersperse` helper is a private top-level function shared by both widgets. It builds a new list with separators inserted, returning the original list unchanged for 0 or 1 children.
- Only imports `flutter/widgets.dart` and `foundation/foundation.dart`, following the primitive layer's dependency rules.

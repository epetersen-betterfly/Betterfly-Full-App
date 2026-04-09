# AuraTabBar

Pill-shaped segmented control for switching between related views or sections. Each tab renders as a rounded pill within a shared container, with an animated selection indicator. The component is externally controlled: the parent provides `selectedIndex` and responds to `onTabChanged` to update state.

**Do not use for:** primary navigation across app areas (use `AuraBottomNavBar`), single actions (use `AuraButton`), or filtering content (use `AuraChipGroup`).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Enum: `AuraTabBarSize`

| Value | Padding (H x V) | Use Case |
|-------|-----------------|----------|
| `sm` | 16 x 8 px | Inline section switchers, compact layouts |
| `md` | 24 x 12 px | Primary view navigation, page-level section switching |

### Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `tabs` | `List<String>` | | Yes | Tab labels. Must contain at least two items. |
| `selectedIndex` | `int` | | Yes | Index of the currently selected tab. |
| `onTabChanged` | `ValueChanged<int>` | | Yes | Called when a tab is tapped with the tapped index. |
| `size` | `AuraTabBarSize` | `.md` | No | Controls padding and label text style. |
| `onDark` | `bool` | `false` | No | Set `true` on dark surfaces for correct color resolution. |
| `semanticLabel` | `String?` | `null` | No | Screen reader label for the tab bar container. Falls back to `'Tab bar'`. |

## Design Tokens (Internals)

### Color Resolution

Colors are resolved via private getters based on `onDark` and selection state:

| Element | Condition | Token | Base Scale | Hex |
|---------|-----------|-------|------------|-----|
| Container background | Light | `AuraColors.surfaceRaised` | white | #FFFFFF |
| Container background | Dark | `AuraColors.alphaWhite10` | 10% white | #1AFFFFFF |
| Selected tab fill | Light | `AuraColors.surfaceSunken` | neutral300 | #DFDED8 |
| Selected tab fill | Dark | `AuraColors.alphaWhite20` | 20% white | #33FFFFFF |
| Unselected tab fill | All | `Colors.transparent` | n/a | transparent |
| Text (selected, light) | Light, selected | `AuraColors.textPrimary` | green950 | #042914 |
| Text (unselected, light) | Light, unselected | `AuraColors.textSecondary` | neutral700 | #737168 |
| Text (all, dark) | Dark | `AuraColors.textInverse` | white | #FFFFFF |

### Typography Resolution

The label style is selected by the `size` property:

| Size | Token | Font | Weight | Size | Line Height | Letter Spacing |
|------|-------|------|--------|------|-------------|----------------|
| `sm` | `AuraTextStyles.labelSm` | Inter | 500 (Medium) | 12 px | 100% | -0.24 px |
| `md` | `AuraTextStyles.labelMd` | Inter | 500 (Medium) | 14 px | 100% | -0.14 px |

The resolved text color is applied via `copyWith(color:)` at render time.

### Spacing Tokens

| Token | Value | Usage in Component |
|-------|-------|--------------------|
| `AuraSpacing.space4` | 4 px | Container inner padding (all sides) |
| `AuraSpacing.space8` | 8 px | Tab vertical padding (`sm`) |
| `AuraSpacing.space12` | 12 px | Tab vertical padding (`md`) |
| `AuraSpacing.space16` | 16 px | Tab horizontal padding (`sm`) |
| `AuraSpacing.space24` | 24 px | Tab horizontal padding (`md`) |
| `AuraSpacing.radiusFull` | 400 px | Border radius for container and each tab pill |

### Motion Tokens

| Token | Value | Usage in Component |
|-------|-------|--------------------|
| `AuraMotion.durationFast` | 100 ms | `AnimatedContainer` duration for tab selection transition |
| `AuraMotion.easeOut` | `Curves.easeOut` | `AnimatedContainer` curve for tab selection transition |

### Shadow

| Token | Condition | Usage |
|-------|-----------|-------|
| `AuraShadows.small` | `onDark: false` | Two-layer box shadow on the outer container |
| (none) | `onDark: true` | Shadow is omitted on dark surfaces |

## Widget Tree

```
Semantics (container: true, label: semanticLabel ?? 'Tab bar')
 └─ Material (transparency)
     └─ Container (padding: space4, color: _containerColor, radiusFull, shadow)
         └─ Row (mainAxisSize: min)
             └─ [for each tab]
                 Semantics (label: tabs[i], selected: i == selectedIndex)
                  └─ InkWell (onTap: onTabChanged(i), radiusFull)
                      └─ AnimatedContainer (durationFast, easeOut, _tabPadding)
                          └─ Text (tabs[i], _labelStyle + color override)
```

Key details:
- `Row` uses `MainAxisSize.min`, so the tab bar only takes the width it needs.
- Each tab is individually wrapped in `Semantics` with `selected` state.
- `AnimatedContainer` provides smooth color transitions when the selected tab changes.
- `Material(transparency)` is required for `InkWell` ripple rendering without a background.
- An assertion enforces a minimum of 2 tabs at construction time.

## Usage Examples

### Basic tab bar

```dart
AuraTabBar(
  tabs: ['Home', 'Benefits', 'Community'],
  selectedIndex: _currentIndex,
  onTabChanged: (index) => setState(() => _currentIndex = index),
)
```

### Small size (compact context)

```dart
AuraTabBar(
  tabs: ['Overview', 'Details'],
  selectedIndex: _tab,
  onTabChanged: (index) => setState(() => _tab = index),
  size: AuraTabBarSize.sm,
)
```

### On a dark surface

```dart
Container(
  color: AuraColors.surfaceInverse,
  padding: EdgeInsets.all(AuraSpacing.space16),
  child: AuraTabBar(
    tabs: ['Activity', 'Stats'],
    selectedIndex: _tab,
    onTabChanged: (index) => setState(() => _tab = index),
    onDark: true,
  ),
)
```

### With indexed content switching

```dart
Column(
  children: [
    AuraTabBar(
      tabs: ['Profile', 'Settings'],
      selectedIndex: _tab,
      onTabChanged: (index) => setState(() => _tab = index),
    ),
    SizedBox(height: AuraSpacing.space16),
    IndexedStack(
      index: _tab,
      children: [ProfileView(), SettingsView()],
    ),
  ],
)
```

## Accessibility

- Outer container is wrapped in `Semantics(container: true, label: ...)`.
- Each tab has its own `Semantics` node with `label` (the tab text) and `selected` state.
- `semanticLabel` defaults to `'Tab bar'`. Provide a custom label when multiple tab bars appear on the same screen (e.g., `semanticLabel: 'Category filter'`).
- Touch target size depends on the `size` variant. `md` provides approximately 48 px vertical tap area (12 px padding + text + 12 px padding + 4 px container padding). `sm` may fall below the 48 px minimum in some configurations.
- `InkWell` provides built-in focus and keyboard navigation support.

## Do / Don't

| Do | Don't |
|----|-------|
| Use for switching between related views within one screen | Use for app-level navigation (use `AuraBottomNavBar`) |
| Set `onDark: true` when placed on dark or inverse surfaces | Assume colors adapt automatically to dark backgrounds |
| Provide at least 2 tabs | Pass a single-item list (assertion will fail) |
| Pair with `IndexedStack` or similar to swap content | Nest another `AuraTabBar` inside a tab's content |
| Provide a custom `semanticLabel` when multiple tab bars exist | Rely on the default label when context is ambiguous |
| Keep tab labels short (1-2 words) | Use full sentences as tab labels |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraBottomNavBar` | Top-level app navigation across major sections |
| `AuraChipGroup` | Filtering or multi-select controls |
| `AuraButton` | Standalone actions or CTAs |
| `AuraToggle` | Binary on/off state rather than view switching |

# AuraBottomNavBar

Dark pill-style bottom navigation bar with a nearly-opaque green fill, sweep-gradient rim stroke, and white icon/label treatment. Always renders as a dark surface element regardless of surrounding context. The selected item receives a frosted white pill indicator while unselected items are dimmed to 30% opacity.

Includes a companion `AuraBuddyContainer` widget for the trailing AI buddy button.

**Do not use for:** top navigation (use `AuraTopBar`), tab switching within a page (use `AuraTabBar`), or action menus (use `AuraBottomSheet`).

## Import

```dart
import 'package:aura_ds/aura_ds.dart';
```

All components, tokens, and primitives are available from this single barrel import.

## API Reference

### Data class: `AuraBottomNavItem`

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| `icon` | `IconData` | Yes | Icon for this destination |
| `label` | `String` | Yes | Text label below the icon |

### AuraBottomNavBar Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `items` | `List<AuraBottomNavItem>` | | Yes | Navigation destinations (2-5 items enforced by assert) |
| `selectedIndex` | `int` | | Yes | Index of the currently selected item |
| `onItemTapped` | `ValueChanged<int>` | | Yes | Called when a destination is tapped |
| `trailing` | `Widget?` | `null` | No | Widget after the nav pill (typically `AuraBuddyContainer`) |
| `onDark` | `bool` | `true` | No | **Deprecated.** Always renders dark, parameter is ignored. |
| `semanticLabel` | `String?` | `null` | No | Screen reader label; falls back to `'Bottom navigation'` |

### AuraBuddyContainer Properties

| Property | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `onTap` | `VoidCallback?` | `null` | No | Called when the buddy circle is tapped |
| `child` | `Widget?` | `null` | No | Content inside the circle; defaults to built-in buddy face vector |
| `onDark` | `bool` | `true` | No | **Deprecated.** Always renders dark, parameter is ignored. |
| `semanticLabel` | `String?` | `null` | No | Screen reader label; falls back to `'Buddy'` |

## Design Tokens (Internals)

### Color Tokens

| Token | Hex / Value | Usage |
|-------|-------------|-------|
| `AuraColors.green950Alpha90` | `#E6042914` (green950 at 90%) | Nav pill and buddy circle fill |
| `AuraColors.alphaWhite12` | `#1FFFFFFF` (12% white) | Selected indicator pill fill |
| `AuraColors.alphaWhite40` | `#66FFFFFF` (40% white) | Gradient rim stroke highlight peaks |
| `AuraColors.alphaWhite5` | `#0DFFFFFF` (5% white) | Gradient rim stroke fade midpoint |
| `AuraColors.textInverse` | `#FFFFFF` (white) | Item icon and label color |
| `AuraColors.white` | `#FFFFFF` | Gradient rim icon stroke top color |
| `AuraColors.forest950` | `#0F1C14` | Buddy face feature color |

### Spacing Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `AuraSpacing.heightLg` | 56 px | Pill height and buddy diameter |
| `AuraSpacing.space16` | 16 px | Horizontal outer padding |
| `AuraSpacing.space8` | 8 px | Vertical outer padding, gap to trailing widget |
| `AuraSpacing.space2` | 2 px | Gap between icon and label |
| `AuraSpacing.space12` | 12 px | Buddy face inner padding |
| `AuraSpacing.paddingNavBarInner` | 3 px | Inner pill padding |
| `AuraSpacing.iconSm` | 16 px | Nav item icon size |
| `AuraSpacing.borderWidthDefault` | 1 px | Rim stroke width |

### Typography Token

| Token | Font | Weight | Size | Line Height | Letter Spacing |
|-------|------|--------|------|-------------|----------------|
| `AuraTextStyles.labelNavItem` | Inter | 500 (Medium) | 10 px | 140% | 0 px |

### Motion Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `AuraMotion.durationNormal` | 200 ms | Indicator slide animation |
| `AuraMotion.durationFast` | 100 ms | Item opacity animation |
| `AuraMotion.easeInOut` | `Curves.easeInOut` | Indicator animation curve |
| `AuraMotion.easeOut` | `Curves.easeOut` | Item opacity curve |

### Opacity Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `AuraOpacity.inactive` | 0.30 | Unselected item opacity |
| `AuraOpacity.pressedFeedback` | 0.65 | Press feedback multiplier (applied to current opacity) |

## Widget Tree

```
Semantics (label: semanticLabel ?? 'Bottom navigation', container: true)
 └─ SafeArea (top: false)
     └─ Padding (h: space16, v: space8)
         └─ Row
             ├─ Expanded
             │   └─ CustomPaint (_GlassPillPainter: green950Alpha90 fill + rim gradient)
             │       └─ Container (height: heightLg, padding: paddingNavBarInner)
             │           └─ LayoutBuilder
             │               └─ Stack
             │                   ├─ AnimatedPositioned (_GlassIndicatorPainter: alphaWhite12 pill + rim)
             │                   └─ Row
             │                       └─ [for each item] Expanded → _NavItem
             │                           └─ Semantics (label, selected, button)
             │                               └─ GestureDetector
             │                                   └─ AnimatedOpacity
             │                                       └─ Column (center)
             │                                           ├─ _GlassRimIcon (iconSm, textInverse)
             │                                           └─ Text (labelNavItem)
             ├─ [if trailing] SizedBox (space8)
             └─ [if trailing] trailing widget
```

## Usage Examples

### Standard 4-tab navigation

```dart
AuraBottomNavBar(
  items: [
    AuraBottomNavItem(icon: AuraIcons.navHome, label: 'Home'),
    AuraBottomNavItem(icon: AuraIcons.navBenefits, label: 'Benefits'),
    AuraBottomNavItem(icon: AuraIcons.navCommunity, label: 'Community'),
    AuraBottomNavItem(icon: AuraIcons.navMarketplace, label: 'Shop'),
  ],
  selectedIndex: _currentIndex,
  onItemTapped: (index) => setState(() => _currentIndex = index),
)
```

### With buddy trailing widget

```dart
AuraBottomNavBar(
  items: [
    AuraBottomNavItem(icon: AuraIcons.navHome, label: 'Home'),
    AuraBottomNavItem(icon: AuraIcons.navBenefits, label: 'Benefits'),
    AuraBottomNavItem(icon: AuraIcons.navCommunity, label: 'Community'),
    AuraBottomNavItem(icon: AuraIcons.navMarketplace, label: 'Shop'),
  ],
  selectedIndex: _currentIndex,
  onItemTapped: (index) => setState(() => _currentIndex = index),
  trailing: AuraBuddyContainer(
    onTap: () => _openBuddy(),
  ),
)
```

### Minimal 2-tab layout

```dart
AuraBottomNavBar(
  items: [
    AuraBottomNavItem(icon: AuraIcons.navHome, label: 'Home'),
    AuraBottomNavItem(icon: AuraIcons.navBenefits, label: 'Benefits'),
  ],
  selectedIndex: _currentIndex,
  onItemTapped: (index) => setState(() => _currentIndex = index),
)
```

### Buddy container with custom child

```dart
AuraBuddyContainer(
  onTap: () => _openBuddy(),
  child: ClipOval(
    child: Image.asset('assets/buddy_avatar.png'),
  ),
)
```

### Inside a Scaffold

```dart
Scaffold(
  body: _pages[_currentIndex],
  bottomNavigationBar: AuraBottomNavBar(
    items: _navItems,
    selectedIndex: _currentIndex,
    onItemTapped: (i) => setState(() => _currentIndex = i),
    trailing: AuraBuddyContainer(onTap: () => _openBuddy()),
  ),
)
```

### With custom semantic label

```dart
AuraBottomNavBar(
  items: _navItems,
  selectedIndex: _currentIndex,
  onItemTapped: (i) => setState(() => _currentIndex = i),
  semanticLabel: 'Main navigation',
)
```

## Accessibility

- Bar wraps in `Semantics(label: ..., container: true)` so screen readers announce it as a navigation region.
- Each item gets `Semantics(label: item.label, selected: ..., button: true, excludeSemantics: true)`.
- Buddy container uses `Semantics(label: 'Buddy', button: true)`.
- Selected vs. unselected state is conveyed both visually (pill indicator + opacity difference) and semantically (`selected: true`).
- Touch targets fill the available width per item; the buddy circle is 56x56 px, exceeding the 48 px minimum.
- `SafeArea` ensures the bar sits above the iOS home indicator.

## Do / Don't

| Do | Don't |
|----|-------|
| Use inside `Scaffold.bottomNavigationBar` | Float manually with `Positioned` at the bottom |
| Provide 2-5 items (assert enforced) | Pass more than 5 or fewer than 2 items |
| Use `AuraIcons.nav*` icons for nav destinations | Use arbitrary large icons that break the pill layout |
| Pass `trailing: AuraBuddyContainer(...)` for the buddy | Place the buddy inside the items list |
| Let `SafeArea` handle bottom insets | Add extra bottom padding that doubles the safe area |
| Provide `semanticLabel` when context is ambiguous | Omit accessibility labels on the buddy container |

## Related Components

| Component | When to Use Instead |
|-----------|-------------------|
| `AuraTabBar` | Tab switching within a single page or section |
| `AuraTopBar` | Top-level navigation bar with title and actions |
| `AuraBottomSheet` | Modal action menus or contextual content |
| `AuraIconButton` | Standalone icon-only tappable actions |

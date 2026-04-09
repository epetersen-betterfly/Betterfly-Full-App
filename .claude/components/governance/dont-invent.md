# Don't Invent: Components That Already Exist

Before creating ANY custom widget, check this list. If what you need is here, use the Aura DS version. If it's not listed and you think it should be custom, ask first.

## Direct Replacements

These are the most common cases where developers build custom widgets unnecessarily.

| Don't create... | Use instead | Notes |
|----------------|-------------|-------|
| Custom buttons or tappable containers | `AuraButton` | Supports primary, secondary, danger, text, and outline variants |
| Custom text links | `AuraLink` | For inline tappable text in paragraphs |
| Custom icon buttons | `AuraIconButton` | For icon-only tap targets |
| Platform-default switches | `AuraToggle` | Consistent appearance across platforms |
| Custom checkboxes | `AuraCheckbox` | Follows Aura visual language |
| Custom radio buttons | `AuraRadioGroup` | Handles group state and selection |
| Custom dropdown menus | `AuraSelect` | Consistent select pattern |
| Custom date pickers | `AuraDatePicker` | Follows Aura modal pattern |
| Custom time pickers | `AuraTimePicker` | Follows Aura modal pattern |
| Custom text inputs | `AuraTextField` | Includes validation states, labels, helper text |
| Custom search bars | `AuraSearchField` | Includes clear button, search icon |
| Custom OTP/PIN inputs | `AuraOtpInput` | Multi-digit verification input |
| Custom phone inputs | `AuraPhoneInput` | Country code + number formatting |
| Custom cards or containers | `AuraCard` | White, dark, and gradient variants with optional glass effect |
| Custom bottom sheets | `AuraBottomSheet` | Consistent drag handle, sizing, animation |
| Custom dialogs | `AuraDialogSheet` | Consistent modal pattern |
| Custom action menus | `AuraActionSheet` | Consistent list-of-actions pattern |
| Custom snackbars | `AuraToast` | Consistent temporary message pattern |
| Custom alert boxes | `AuraAlert` | Inline contextual messages with status variants |
| Custom banners | `AuraBanner` | Top-of-screen persistent messages |
| Custom tooltips | `AuraTooltip` | Consistent hover/tap info pattern |
| Custom sliders | `AuraSlider` | Follows Aura visual language |
| Custom star ratings | `AuraRating` | Consistent rating pattern |
| Custom progress bars | `AuraProgress` | Linear and circular variants |
| Custom step indicators | `AuraStepper` | Stepped flow visualization |
| Custom tab bars | `AuraTabBar` | Consistent tab switching pattern |
| Custom bottom nav bars | `AuraBottomNavBar` | Consistent bottom navigation |
| Custom app bars | `AuraAppBar` | Consistent top navigation |
| Custom back buttons | `AuraBackButton` | Consistent back navigation affordance |
| Custom avatars | `AuraAvatar` | Image, initials, and placeholder variants |
| Custom badges/notification dots | `AuraBadge` | Count, dot, and currency variants |
| Custom tags/labels | `AuraTag` | Consistent category labels |
| Custom chips | `AuraChip` | Consistent selection chips |
| Custom list items/rows | `AuraListItem` | Consistent tappable list rows |
| Custom section headers | `AuraSectionHeader` | Consistent section titles with optional actions |
| Custom dividers | `AuraDivider` | Uses correct border tokens |
| Custom expandable/collapsible sections | `AuraAccordion` | Consistent expand/collapse pattern |
| Custom accordions with mutual exclusion | `AuraAccordionGroup` | Single-open accordion behavior |
| Custom carousels or page swipers | `AuraCarousel` | Dot indicators, auto-play, edge-bleed |
| Custom swipe-to-delete/action rows | `AuraSwipeAction` | Consistent swipe gesture pattern |
| Custom pull-to-refresh | `AuraPullToRefresh` | Consistent refresh pattern |
| Custom countdown timers | `AuraCountdown` | Consistent countdown display |
| Custom streak/progress trackers | `AuraStreakTracker` | Gamification streak pattern |
| Frosted glass / blur containers | `AuraGlassMorphism` | Consistent blur + tint effect |
| Gradient border wrappers | `AuraGradientBorder` | Consistent gradient stroke technique |
| Custom styled containers | `AuraBox` | Foundation container primitive with token-based styling |
| Custom styled text | `AuraText` | Text primitive that enforces typography tokens |
| Custom styled icons | `AuraIcon` | Icon primitive with correct sizing tokens |
| Custom image containers | `AuraImageContainer` | Consistent image display with loading/error states |

## What to Do When Something Is Missing

If you need a widget that is NOT in the list above:

1. **Check if a combination works.** Many "custom" needs are solved by composing existing components (e.g., an `AuraCard` containing `AuraListItem` rows).

2. **Check the primitives.** `AuraBox`, `AuraText`, `AuraIcon`, `AuraDivider`, and `AuraStack` are general-purpose building blocks. Use them with Aura tokens to build layouts that don't map to a specific component.

3. **Ask before inventing.** If neither components nor primitives cover your need, flag it. Do not silently create a custom widget, as it may already be planned or there may be a design reason it doesn't exist.

## Common Anti-Patterns

| Anti-Pattern | Why It's Wrong | Correct Approach |
|-------------|---------------|-----------------|
| `Container(decoration: BoxDecoration(color: Color(0xFF...)))` | Hardcoded color, not using Aura tokens | `AuraBox(color: AuraColors.surfaceRaised, ...)` or `AuraCard(...)` |
| `Text('Hello', style: TextStyle(fontSize: 16))` | Hardcoded font size | `AuraText('Hello', style: AuraTextStyles.paragraphRegular)` |
| `SizedBox(height: 16)` | Hardcoded spacing | `SizedBox(height: AuraSpacing.space16)` |
| `BorderRadius.circular(12)` | Hardcoded radius | `BorderRadius.circular(AuraSpacing.radiusMd)` |
| `GestureDetector(child: Container(...))` | Custom tappable surface | `AuraButton(...)` or `AuraListItem(...)` |
| `showModalBottomSheet(builder: ...)` | Custom bottom sheet | `AuraBottomSheet.show(context, ...)` |
| `ScaffoldMessenger.of(context).showSnackBar(...)` | Platform snackbar | `AuraToast.show(context, ...)` |

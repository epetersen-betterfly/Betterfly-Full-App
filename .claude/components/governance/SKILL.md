# Aura DS: Agent Governance

Read this file FIRST before writing any UI code that uses the `aura_ds` package. It routes you to the right reference material and enforces design system rules.

## Golden Rules

1. **Import from the barrel only:** `import 'package:aura_ds/aura_ds.dart';`
2. **Never hardcode visual values.** No raw colors, font sizes, spacing, or radii. Always use `AuraColors.*`, `AuraTextStyles.*`, `AuraSpacing.*` tokens.
3. **Never invent components.** If a widget exists in Aura DS, use it. If it doesn't, check `dont-invent.md` before building anything custom. When in doubt, ask.
4. **Always check the reference.** Before using any `Aura*` widget, read its reference file at `.claude/components/aura-{name}.md`.

## How to Find the Right Component

### By purpose

| Need | Component | Reference |
|------|-----------|-----------|
| Primary/secondary action | `AuraButton` | `aura-button.md` |
| Inline text link | `AuraLink` | `aura-link.md` |
| Icon-only tap target | `AuraIconButton` | `aura-icon-button.md` |
| Content container | `AuraCard` | `aura-card.md` |
| Notification count/status dot | `AuraBadge` | `aura-badge.md` |
| Category label | `AuraTag` | `aura-tag.md` |
| Small status label | `AuraChip` | `aura-chip.md` |
| Binary toggle | `AuraToggle` | `aura-toggle.md` |
| Binary selection | `AuraCheckbox` | `aura-checkbox.md` |
| Single choice from group | `AuraRadioGroup` | `aura-radio-group.md` |
| Text input | `AuraTextField` | `aura-text-field.md` |
| Search input | `AuraSearchField` | `aura-search-field.md` |
| Dropdown selection | `AuraSelect` | `aura-select.md` |
| Scrollable pages | `AuraCarousel` | `aura-carousel.md` |
| Progress indicator | `AuraProgress` | `aura-progress.md` |
| Stepped flow | `AuraStepper` | `aura-stepper.md` |
| List row | `AuraListItem` | `aura-list-item.md` |
| Section divider | `AuraDivider` | `aura-divider.md` |
| Section title | `AuraSectionHeader` | `aura-section-header.md` |
| Top navigation bar | `AuraAppBar` | `aura-app-bar.md` |
| Bottom navigation | `AuraBottomNavBar` | `aura-bottom-nav-bar.md` |
| Tab switching | `AuraTabBar` | `aura-tab-bar.md` |
| Modal dialog | `AuraDialogSheet` | `aura-dialog-sheet.md` |
| Bottom drawer | `AuraBottomSheet` | `aura-bottom-sheet.md` |
| Action menu | `AuraActionSheet` | `aura-action-sheet.md` |
| Temporary message | `AuraToast` | `aura-toast.md` |
| Inline alert | `AuraAlert` | `aura-alert.md` |
| Top banner | `AuraBanner` | `aura-banner.md` |
| Hover/tap info | `AuraTooltip` | `aura-tooltip.md` |
| User photo/initials | `AuraAvatar` | `aura-avatar.md` |
| Image display | `AuraImageContainer` | `aura-image-container.md` |
| Expandable section | `AuraAccordion` | `aura-accordion.md` |
| Back navigation | `AuraBackButton` | `aura-back-button.md` |
| Frosted glass effect | `AuraGlassMorphism` | `aura-glass-morphism.md` |
| Gradient stroke | `AuraGradientBorder` | `aura-gradient-border.md` |
| Foundation container | `AuraBox` | `aura-box.md` |

### Decision trees

**"Should I use a Button or a Link?"**
- Standalone action (CTA, form submit, navigation to a new screen) -> `AuraButton`
- Inline text within a paragraph or helper text -> `AuraLink`
- Icon-only action (toolbar, compact layout) -> `AuraIconButton`

**"Should I use a Toggle, Checkbox, or Radio?"**
- On/off setting (single item) -> `AuraToggle`
- Multiple independent selections -> `AuraCheckbox`
- Single selection from a visible group -> `AuraRadioGroup`
- Single selection from a long list -> `AuraSelect`

**"Should I use a Dialog, BottomSheet, or ActionSheet?"**
- Confirmation or alert (short content) -> `AuraDialogSheet`
- Rich content panel (forms, lists, detail views) -> `AuraBottomSheet`
- List of actions to choose from -> `AuraActionSheet`

**"Should I use a Toast, Alert, or Banner?"**
- Temporary, non-blocking feedback -> `AuraToast`
- Inline contextual message within page content -> `AuraAlert`
- Persistent message at the top of a screen -> `AuraBanner`

## Token Usage Rules

Before using tokens directly, read the relevant token reference:
- **Colors:** `tokens/colors.md`
- **Typography:** `tokens/typography.md`
- **Spacing:** `tokens/spacing.md`
- **Motion:** `tokens/motion.md`

Key rules:
- Use **semantic tokens** (e.g., `AuraColors.textPrimary`) not base scale tokens (e.g., `AuraColors.green950`) in application code
- The `onDark` parameter on components handles dark surface colors. Do NOT manually switch tokens based on background.
- Border radius always uses `AuraSpacing.radius*` tokens, never raw values
- Component heights use `AuraSpacing.height*` tokens (`heightSm`, `heightMd`, `heightLg`)

## Patterns

For common UI patterns, check the patterns directory:
- **Empty states:** `patterns/empty-states.md`
- **Loading:** `patterns/loading.md`
- **Error handling:** `patterns/error-handling.md`
- **Forms:** `patterns/forms.md`

## Accessibility Requirements

Every screen and component MUST:
- Provide `semanticLabel` on all interactive widgets
- Meet WCAG AA contrast ratios (4.5:1 for text, 3:1 for large text)
- Never rely on color alone to convey meaning (pair with icons or text)
- Ensure tap targets are at least 48x48 px

## File Reading Order

When starting work on a new screen or feature:

1. Read this file (`governance/SKILL.md`)
2. Read `governance/dont-invent.md`
3. Identify which components you need from the table above
4. Read each component's reference file
5. Read relevant token files if using tokens directly
6. Read relevant pattern files if implementing common patterns

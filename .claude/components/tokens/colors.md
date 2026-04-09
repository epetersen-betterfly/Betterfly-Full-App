# Color Tokens

All colors are accessed via `AuraColors.*`. Always use **semantic tokens** in application code, not base scale tokens.

```dart
import 'package:aura_ds/aura_ds.dart';
```

## Rules

1. **Never hardcode colors.** No `Color(0xFF...)`, `Colors.*`, or `Color.fromRGBO(...)`.
2. **Use semantic tokens, not base scale.** Write `AuraColors.textPrimary`, not `AuraColors.green950`.
3. **Use `onDark` parameter** on components for dark surfaces. Do NOT manually pick dark-mode token variants.
4. **State overlays are additive.** For hover/pressed states, layer a state overlay token on top of the base color.

## Surfaces

| Token | Base | Usage |
|-------|------|-------|
| `surfaceDefault` | neutral100 | Page/container background |
| `surfaceRaised` | white | Cards, modals, elevated content |
| `surfaceSunken` | neutral300 | Recessed/nested areas |
| `surfaceOverlay` | alphaBlack40 | Modal backdrop scrim |
| `surfaceInverse` | green950 | Dark surfaces |
| `surfaceDisabled` | neutral200 | Disabled container backgrounds |
| `surfaceSelected` | green100 | Selected/active backgrounds |
| `surfaceSecondary` | sand200 | Secondary content areas |
| `surfaceTertiary` | cream200 | Tertiary content areas |
| `surfaceTertiarySubtle` | cream50 | Subtle tertiary areas |
| `surfaceElevated` | white | Highly elevated surfaces |
| `surfaceSubtle` | neutral300 | Subtle surface variations |
| `surfacePositive` | emerald500 | Success/positive surfaces |
| `surfaceDarkAlt` | forest950 | Dark alternative surface |
| `surfaceDarkMid` | forest900 | Mid-tone dark surface |
| `surfaceWarm` | sand200 | Warm-toned surfaces |
| `surfaceCream` | cream200 | Cream backgrounds |
| `surfaceCreamLight` | cream50 | Light cream backgrounds |

## Text

| Token | Base | Usage |
|-------|------|-------|
| `textPrimary` | green950 | Body text, headings |
| `textSecondary` | neutral700 | Supporting/helper text |
| `textTertiary` | neutral600 | Placeholder, metadata |
| `textDisabled` | neutral500 | Disabled labels |
| `textInverse` | white | Text on dark surfaces |
| `textInverseSubtle` | alphaWhite60 | Subtle text on dark surfaces |
| `textLink` | green800 | Inline link text |
| `textAccent` | lime500 | Accent text |

## Icons

| Token | Base | Usage |
|-------|------|-------|
| `iconPrimary` | green950 | Default icons |
| `iconSecondary` | neutral700 | Supporting icons |
| `iconTertiary` | neutral600 | Placeholder icons |
| `iconDisabled` | neutral500 | Disabled icons |
| `iconInverse` | white | Icons on dark surfaces |

## Borders

| Token | Base | Usage |
|-------|------|-------|
| `borderDefault` | neutral400 | Standard borders (cards, inputs) |
| `borderSubtle` | neutral200 | Inner dividers, subtle separators |
| `borderHover` | neutral500 | Hovered input borders |
| `borderStrong` | neutral600 | Active/emphasized borders |
| `borderFocus` | teal800 | Focus rings |
| `borderError` | red500 | Validation error borders |
| `borderDisabled` | neutral300 | Disabled borders |

## Interactive: Primary

For primary buttons and controls.

| Token | Base | Usage |
|-------|------|-------|
| `interactivePrimaryDefault` | green950 | Default background |
| `interactivePrimarySubtle` | green100 | Subtle variant background |
| `interactivePrimaryPressed` | greenDeep | Pressed state |
| `interactivePrimaryHover` | green800 | Hover state |
| `interactivePrimaryDisabled` | neutral400 | Disabled background |
| `interactivePrimaryOnDefault` | white | Text/icon on default |
| `interactivePrimaryOnSubtle` | green950 | Text/icon on subtle |
| `interactivePrimaryOnPressed` | white | Text/icon on pressed |
| `interactivePrimaryOnDisabled` | neutral500 | Text/icon on disabled |

## Interactive: Secondary

For secondary buttons and controls.

| Token | Base | Usage |
|-------|------|-------|
| `interactiveSecondaryDefault` | teal400 | Default background |
| `interactiveSecondarySubtle` | teal100 | Subtle variant background |
| `interactiveSecondaryPressed` | teal600 | Pressed state |
| `interactiveSecondaryHover` | teal300 | Hover state |
| `interactiveSecondaryDisabled` | neutral400 | Disabled background |
| `interactiveSecondaryOnDefault` | green950 | Text/icon on default |
| `interactiveSecondaryOnSubtle` | forest600 | Text/icon on subtle |
| `interactiveSecondaryOnPressed` | greenDeep | Text/icon on pressed |
| `interactiveSecondaryOnDisabled` | neutral500 | Text/icon on disabled |

## Interactive: Danger

For destructive actions.

| Token | Base | Usage |
|-------|------|-------|
| `interactiveDangerDefault` | red600 | Default background |
| `interactiveDangerSubtle` | red50 | Subtle variant background |
| `interactiveDangerPressed` | red700 | Pressed state |
| `interactiveDangerHover` | red400 | Hover state |
| `interactiveDangerDisabled` | neutral400 | Disabled background |
| `interactiveDangerOnDefault` | white | Text/icon on default |
| `interactiveDangerOnSubtle` | red700 | Text/icon on subtle |
| `interactiveDangerOnPressed` | white | Text/icon on pressed |
| `interactiveDangerOnDisabled` | neutral500 | Text/icon on disabled |

## Status

Four status categories, each with a consistent token set.

### Success

| Token | Base | Usage |
|-------|------|-------|
| `statusSuccessDefault` | emerald500 | Primary success color |
| `statusSuccessSurface` | emerald50 | Alert/banner background |
| `statusSuccessText` | green950 | Text in success context |
| `statusSuccessStrong` | emerald700 | Bold success accent |
| `statusSuccessEmphasis` | emerald400 | Emphasis/icon color |
| `statusSuccessBorder` | emerald300 | Border color |

### Warning

| Token | Base | Usage |
|-------|------|-------|
| `statusWarningDefault` | amber500 | Primary warning color |
| `statusWarningSurface` | amber50 | Alert/banner background |
| `statusWarningText` | green950 | Text in warning context |
| `statusWarningStrong` | amber700 | Bold warning accent |
| `statusWarningEmphasis` | amber400 | Emphasis/icon color |
| `statusWarningBorder` | amber300 | Border color |

### Error

| Token | Base | Usage |
|-------|------|-------|
| `statusErrorDefault` | red500 | Primary error color |
| `statusErrorSurface` | red50 | Alert/banner background |
| `statusErrorText` | green950 | Text in error context |
| `statusErrorStrong` | red600 | Bold error accent |
| `statusErrorEmphasis` | red400 | Emphasis/icon color |
| `statusErrorBorder` | red300 | Border color |

### Info

| Token | Base | Usage |
|-------|------|-------|
| `statusInfoDefault` | lime500 | Primary info color |
| `statusInfoSurface` | lime50 | Alert/banner background |
| `statusInfoText` | green950 | Text in info context |
| `statusInfoStrong` | teal700 | Bold info accent |
| `statusInfoEmphasis` | teal600 | Emphasis/icon color |
| `statusInfoBorder` | lime300 | Border color |

## State Overlays

Layer these on interactive elements for hover/pressed/focus feedback. They are semi-transparent and meant to be applied on top of the base color.

### On light surfaces

| Token | Opacity | Usage |
|-------|---------|-------|
| `stateHoverLight` | 8% green950 | Hover feedback |
| `statePressedLight` | 12% green950 | Press feedback |
| `stateFocusedLight` | 12% green950 | Focus ring fill |

### On dark surfaces

| Token | Opacity | Usage |
|-------|---------|-------|
| `stateHoverDark` | 10% white | Hover feedback |
| `statePressedDark` | 20% white | Press feedback |

### On special surfaces (gradients/glass)

| Token | Opacity | Usage |
|-------|---------|-------|
| `stateHoverSpecial` | 5% black | Hover feedback |
| `statePressedSpecial` | 10% black | Press feedback |

### Disabled on dark surfaces

| Token | Opacity | Usage |
|-------|---------|-------|
| `stateDisabledDarkBg` | 10% white | Disabled background |
| `stateDisabledDarkFg` | 40% white | Disabled text/icon |
| `stateDisabledDarkBorder` | 20% white | Disabled border |

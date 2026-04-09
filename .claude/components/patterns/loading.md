# Pattern: Loading States

How to indicate that content is being fetched or processed.

## Decision: Skeleton vs Spinner

| Use | When |
|-----|------|
| **Skeleton placeholders** | Replacing content that has a known layout (lists, cards, profiles) |
| **`AuraProgress` spinner** | Indeterminate loading with no predictable layout (initial page load, search) |
| **Inline spinner** | Inside a button or small area after user action |

## Skeleton Pattern

Use `AuraBox` containers with `AuraColors.surfaceSunken` to represent content placeholders:

```dart
Column(
  crossAxisAlignment: CrossAxisAlignment.start,
  children: [
    // Title placeholder
    AuraBox(
      width: 200,
      height: AuraSpacing.space16,
      color: AuraColors.surfaceSunken,
      borderRadius: BorderRadius.circular(AuraSpacing.radiusSm),
    ),
    SizedBox(height: AuraSpacing.space8),
    // Body text placeholder
    AuraBox(
      width: double.infinity,
      height: AuraSpacing.space12,
      color: AuraColors.surfaceSunken,
      borderRadius: BorderRadius.circular(AuraSpacing.radiusSm),
    ),
  ],
)
```

## Spinner Pattern

```dart
Center(
  child: AuraProgress(
    variant: AuraProgressVariant.circular,
    semanticLabel: 'Loading rewards',
  ),
)
```

## Button Loading State

Use the button's built-in loading state, not a separate spinner:

```dart
AuraButton(
  label: 'Submit',
  isLoading: true,
  onPressed: null, // disabled while loading
)
```

## Rules

- Always provide a `semanticLabel` describing WHAT is loading
- Never show a blank screen. Show skeleton or spinner immediately.
- Skeletons should match the approximate shape and count of the expected content
- For lists, show 3-5 skeleton items (not the full expected count)
- Use `AuraMotion.durationSpinner` (1000 ms) for custom spinner animations
- If loading takes > 3 seconds, consider adding a text hint ("This may take a moment")

# Pattern: Empty States

How to handle screens or sections with no data to display.

## Required Elements

Every empty state MUST include:

1. **Illustration or icon** (centered, using `AuraIcons.*` or `AuraIllustrations.*`)
2. **Title** explaining what's empty (e.g., "No rewards yet")
3. **Description** explaining why or what to do next
4. **Primary action** (optional but recommended) giving the user a path forward

## Layout

```dart
Column(
  mainAxisAlignment: MainAxisAlignment.center,
  children: [
    Icon(
      AuraIcons.inbox,
      size: AuraSpacing.iconLg,
      color: AuraColors.iconTertiary,
    ),
    SizedBox(height: AuraSpacing.space16),
    Text(
      'No messages yet',
      style: AuraTextStyles.h2.copyWith(color: AuraColors.textPrimary),
    ),
    SizedBox(height: AuraSpacing.space8),
    Text(
      'When you receive messages, they will appear here.',
      style: AuraTextStyles.paragraphRegular,
      textAlign: TextAlign.center,
    ),
    SizedBox(height: AuraSpacing.space24),
    AuraButton(
      label: 'Start a conversation',
      onPressed: () => startConversation(),
    ),
  ],
)
```

## Rules

- Center the empty state vertically in the available space
- Use `AuraColors.iconTertiary` for the illustration/icon (not primary)
- Title uses `h2`, description uses `paragraphRegular`
- Keep description under two lines
- The action button should address the empty state directly ("Add a reward", not "Go to settings")
- If there's no meaningful action, omit the button

## Component Availability

If your project has `AuraEmptyState` (check the component list), use it instead of building from scratch. Not all Aura DS versions include it.

# Pattern: Error Handling

How to communicate errors to users using Aura DS components.

## Decision: Inline vs Modal vs Toast

| Use | When |
|-----|------|
| **`AuraAlert` (inline)** | Form validation, field-level errors, contextual warnings |
| **`AuraDialogSheet` (modal)** | Critical errors requiring acknowledgment (session expired, destructive action failed) |
| **`AuraToast` (temporary)** | Non-critical feedback (network retry succeeded, minor issue resolved) |
| **`AuraBanner` (persistent)** | Ongoing issues affecting the whole screen (offline mode, maintenance) |

## Form Validation (Inline)

Use `AuraTextField` built-in error state, not a separate alert:

```dart
AuraTextField(
  label: 'Email',
  value: email,
  error: emailError, // shows error styling + message automatically
  onChanged: (v) => validateEmail(v),
)
```

For section-level validation summaries:

```dart
AuraAlert(
  variant: AuraAlertVariant.error,
  title: 'Please fix the following',
  description: '2 fields need your attention',
)
```

## Network/API Errors (Modal or Toast)

**Recoverable errors** (retry possible):

```dart
AuraToast.show(
  context,
  message: 'Could not load rewards. Tap to retry.',
  variant: AuraToastVariant.error,
  action: AuraToastAction(label: 'Retry', onPressed: retry),
)
```

**Critical errors** (requires user decision):

```dart
AuraDialogSheet.show(
  context,
  title: 'Session expired',
  description: 'Please sign in again to continue.',
  primaryAction: AuraDialogAction(label: 'Sign in', onPressed: signIn),
)
```

## Persistent Issues (Banner)

```dart
AuraBanner(
  variant: AuraBannerVariant.warning,
  title: 'You are offline',
  description: 'Some features may not be available.',
)
```

## Rules

- Use `statusError*` tokens for error states, `statusWarning*` for warnings
- Always provide a path to recovery (retry button, sign-in link, dismiss action)
- Error text should explain what happened AND what to do, not just "Something went wrong"
- Form errors should appear inline next to the field, not in a separate section
- Toast errors auto-dismiss after ~4 seconds. Critical errors must NOT auto-dismiss.
- Never show raw error messages or stack traces to users

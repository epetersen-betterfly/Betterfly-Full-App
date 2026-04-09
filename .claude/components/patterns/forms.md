# Pattern: Forms

How to build forms using Aura DS components.

## Component Selection

| Field Type | Component |
|-----------|-----------|
| Short text (name, email) | `AuraTextField` |
| Search | `AuraSearchField` |
| Single choice from short list (2-5) | `AuraRadioGroup` |
| Single choice from long list (6+) | `AuraSelect` |
| Multiple choices | `AuraCheckbox` (one per option) |
| On/off setting | `AuraToggle` |
| Date | `AuraDatePicker` |
| Time | `AuraTimePicker` |
| Phone number | `AuraPhoneInput` |
| OTP/verification code | `AuraOtpInput` |
| Range selection | `AuraSlider` |

## Layout

### Field ordering

Place fields in the order users expect to complete them:
1. Identity fields first (name, email, phone)
2. Detail fields next (address, preferences)
3. Confirmation fields last (password confirm, terms checkbox)

### Spacing between fields

```dart
Column(
  crossAxisAlignment: CrossAxisAlignment.start,
  children: [
    AuraTextField(label: 'First name', ...),
    SizedBox(height: AuraSpacing.space16),
    AuraTextField(label: 'Last name', ...),
    SizedBox(height: AuraSpacing.space16),
    AuraTextField(label: 'Email', ...),
    SizedBox(height: AuraSpacing.space24), // larger gap before submit
    AuraButton(label: 'Continue', onPressed: submit),
  ],
)
```

- Use `space16` between fields in the same group
- Use `space24` between groups or before the submit button
- Use `space8` between a field label and its helper text (if external to the component)

### Section headers in long forms

```dart
AuraSectionHeader(title: 'Personal Information'),
SizedBox(height: AuraSpacing.space16),
// ... fields ...
SizedBox(height: AuraSpacing.space24),
AuraSectionHeader(title: 'Preferences'),
SizedBox(height: AuraSpacing.space16),
// ... fields ...
```

## Validation

### Timing

- Validate on blur (when the user leaves a field), not on every keystroke
- Show errors immediately for fields the user has already attempted
- On form submit, validate all fields and scroll to the first error

### Error display

Use `AuraTextField`'s built-in `error` parameter:

```dart
AuraTextField(
  label: 'Email',
  value: email,
  error: isSubmitted ? validateEmail(email) : null,
  onChanged: (v) => setState(() => email = v),
)
```

### Submit button state

Disable the submit button only when the form is actively submitting (loading). Do NOT disable it based on validation state, as this prevents users from discovering what's wrong.

```dart
AuraButton(
  label: 'Submit',
  isLoading: isSubmitting,
  onPressed: isSubmitting ? null : handleSubmit,
)
```

## Rules

- Every form field MUST have a `label`
- Use `AuraTextField`'s `helperText` for guidance, not placeholder text
- Placeholder text is for format hints only (e.g., "DD/MM/YYYY")
- Required fields should be the default. Mark optional fields with "(optional)" in the label.
- Submit buttons go at the bottom, full-width on mobile
- For multi-step forms, use `AuraStepper` to show progress
- Always provide a way to go back (in multi-step) or cancel (in single-step)
